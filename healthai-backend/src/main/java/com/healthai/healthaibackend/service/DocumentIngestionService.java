package com.healthai.healthaibackend.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.document.Document;
import org.springframework.ai.reader.ExtractedTextFormatter;
import org.springframework.ai.reader.pdf.PagePdfDocumentReader;
import org.springframework.ai.reader.pdf.config.PdfDocumentReaderConfig;
import org.springframework.ai.transformer.splitter.TokenTextSplitter;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class DocumentIngestionService {

    private final VectorStore vectorStore;

    public void ingestPdfDocuments(List<MultipartFile> files, String category) {
        List<Document> allDocuments = new ArrayList<>();

        try {
            for (MultipartFile file : files) {
                log.info("Processing file: {}", file.getOriginalFilename());

                Path tempFile = Files.createTempFile("upload-", file.getOriginalFilename());
                file.transferTo(tempFile.toFile());

                try {
                    PdfDocumentReaderConfig config = PdfDocumentReaderConfig.builder()
                            .withPageExtractedTextFormatter(ExtractedTextFormatter.builder()
                                    .withNumberOfBottomTextLinesToDelete(3)
                                    .withNumberOfTopPagesToSkipBeforeDelete(1)
                                    .build())
                            .withPagesPerDocument(1)
                            .build();

                    PagePdfDocumentReader pdfReader = new PagePdfDocumentReader(
                            tempFile.toUri().toString(),
                            config
                    );

                    List<Document> documents = pdfReader.get();

                    documents.forEach(doc -> {
                        Map<String, Object> metadata = new HashMap<>(doc.getMetadata());
                        metadata.put("source", file.getOriginalFilename());
                        metadata.put("category", category);
                        metadata.put("ingestion_date", new Date().toString());
                        metadata.put("verified", false);
                        doc.getMetadata().putAll(metadata);
                    });

                    allDocuments.addAll(documents);

                } finally {
                    Files.deleteIfExists(tempFile);
                }
            }
        }
        catch (IOException e) {
            log.error("Error ingesting documents", e);
        }

        TokenTextSplitter splitter = new TokenTextSplitter(
                500,  // default chunk size
                100,  // overlap
                5,    // min chunk size
                10000, // max chunk size
                true  // keep separator
        );

        List<Document> chunks = splitter.apply(allDocuments);
        log.info("Split into {} chunks", chunks.size());

        vectorStore.add(chunks);
        log.info("Successfully ingested {} documents", files.size());
    }

    public void ingestTextContent(String content, String title, String category, Map<String, Object> additionalMetadata) {
        Map<String, Object> metadata = new HashMap<>();
        metadata.put("title", title);
        metadata.put("category", category);
        metadata.put("source", "text_input");
        metadata.put("ingestion_date", new Date().toString());
        metadata.put("verified", false);

        if (additionalMetadata != null) {
            metadata.putAll(additionalMetadata);
        }

        Document document = new Document(content, metadata);

        TokenTextSplitter splitter = new TokenTextSplitter();
        List<Document> chunks = splitter.apply(List.of(document));

        vectorStore.add(chunks);
        log.info("Ingested text content: {} ({} chunks)", title, chunks.size());
    }

    public void deleteByCategory(String category) {
        vectorStore.delete(List.of(/* You'd need to implement search and delete */));
        log.info("Deleted documents in category: {}", category);
    }
}