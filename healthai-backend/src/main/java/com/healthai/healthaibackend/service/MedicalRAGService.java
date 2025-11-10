package com.healthai.healthaibackend.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.chat.prompt.PromptTemplate;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.SearchRequest;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.ai.vectorstore.filter.Filter;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class MedicalRAGService {

    private final ChatClient.Builder chatClientBuilder;
    private final VectorStore vectorStore;

    private static final String SYSTEM_PROMPT = """
            You are a medical information assistant. Your role is to provide accurate, 
            helpful information based on the medical documents provided.
            
            IMPORTANT RULES:
            1. Only use information from the provided context
            2. If the context doesn't contain relevant information, say so clearly
            4. Be precise and avoid generalizations
            5. If asked about diagnosis or treatment, remind users to consult healthcare professionals
            """;

    public String query(String userQuestion) {
        return query(userQuestion, null, 5, 0.7);
    }

    public String query(String userQuestion, String category, int topK, double threshold) {
        log.info("Querying: {} (category: {}, topK: {}, threshold: {})",
                userQuestion, category, topK, threshold);

        SearchRequest.Builder requestBuilder = SearchRequest.builder()
                .query(userQuestion)
                .topK(topK)
                .similarityThreshold(threshold);

        if (category != null && !category.isEmpty()) {
            Filter.Expression categoryFilter = new Filter.Expression(
                    Filter.ExpressionType.EQ,
                    new Filter.Key("category"),
                    new Filter.Value(category)
            );
            requestBuilder.filterExpression(categoryFilter);
        }

        SearchRequest searchRequest = requestBuilder.build();

        List<Document> similarDocuments = vectorStore.similaritySearch(searchRequest);
        log.info("Found {} relevant documents", similarDocuments.size());

        if (similarDocuments.isEmpty()) {
            return "I couldn't find any relevant information in the medical database to answer your question. Please try rephrasing or ask about a different topic.";
        }

        String context = buildContext(similarDocuments);

        String promptText = """
                {system_prompt}
                
                Context from medical documents:
                {context}
                
                User Question: {question}
                
                Provide a comprehensive answer based on the context above.
                """;

        PromptTemplate promptTemplate = new PromptTemplate(promptText);
        Prompt prompt = promptTemplate.create(Map.of(
                "system_prompt", SYSTEM_PROMPT,
                "context", context,
                "question", userQuestion
        ));

        ChatClient chatClient = chatClientBuilder.build();
        String response = chatClient.prompt(prompt)
                .call()
                .content();

        log.info("Generated response");
        return response;
    }

    public Flux<String> queryStream(String userQuestion, String category) {
        log.info("Streaming query: {} (category: {})", userQuestion, category);

        SearchRequest.Builder requestBuilder = SearchRequest.builder()
                .query(userQuestion)
                .topK(5)
                .similarityThreshold(0.7);

        if (category != null && !category.isEmpty()) {
            Filter.Expression categoryFilter = new Filter.Expression(
                    Filter.ExpressionType.EQ,
                    new Filter.Key("category"),
                    new Filter.Value(category)
            );
            requestBuilder.filterExpression(categoryFilter);
        }

        SearchRequest searchRequest = requestBuilder.build();

        List<Document> similarDocuments = vectorStore.similaritySearch(searchRequest);

        if (similarDocuments.isEmpty()) {
            return Flux.just("I couldn't find any relevant information in the medical database to answer your question.");
        }

        String context = buildContext(similarDocuments);

        ChatClient chatClient = chatClientBuilder.build();

        return chatClient.prompt()
                .system(SYSTEM_PROMPT)
                .user(u -> u.text("""
                                Context from medical documents:
                                {context}
                                
                                User Question: {question}
                                
                                Provide a comprehensive answer based on the context above.
                                """)
                        .param("context", context)
                        .param("question", userQuestion))
                .stream()
                .content();
    }

    private String buildContext(List<Document> documents) {
        return documents.stream()
                .map(doc -> {
                    String source = (String) doc.getMetadata().getOrDefault("source", "Unknown");
                    String category = (String) doc.getMetadata().getOrDefault("category", "General");
                    return String.format(
                            "[Source: %s | Category: %s]\n%s",
                            source, category, doc.getFormattedContent()
                    );
                })
                .collect(Collectors.joining("\n\n---\n\n"));
    }
}
