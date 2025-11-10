package com.healthai.healthaibackend.controller;

import com.healthai.healthaibackend.controller.model.HealthAiResponse;
import com.healthai.healthaibackend.controller.model.QueryRequest;
import com.healthai.healthaibackend.service.DocumentIngestionService;
import com.healthai.healthaibackend.service.MedicalRAGService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/medical")
@RequiredArgsConstructor
@Slf4j
public class DataIngestionController {
    private final MedicalRAGService ragService;
    private final DocumentIngestionService ingestionService;

    @PostMapping("/query")
    public ResponseEntity<HealthAiResponse> query(@RequestBody QueryRequest request) {
            log.info("Query request: question='{}', category='{}', topK={}, threshold={}",
                    request.question(), request.category(), request.topK(), request.threshold());

            String answer = ragService.query(
                    request.question(),
                    request.category(),
                    request.topK() != null ? request.topK() : 5,
                    request.threshold() != null ? request.threshold() : 0.7
            );
            return ResponseEntity.ok(HealthAiResponse.builder()
                    .success(true)
                    .message(answer)
                    .build());
    }

    @PostMapping("/ingest/pdf")
    public ResponseEntity<HealthAiResponse> ingestPdfDocuments(@RequestParam("files") List<MultipartFile> files,
                                                               @RequestParam(value = "category", defaultValue = "general") String category) {

        log.info("Ingesting {} PDF files with category: {}", files.size(), category);

        for (MultipartFile file : files) {
            log.info("File: name='{}', size={} bytes, contentType='{}'",
                    file.getOriginalFilename(), file.getSize(), file.getContentType());
        }

        ingestionService.ingestPdfDocuments(files, category);
        return ResponseEntity.ok(HealthAiResponse.builder()
                        .success(true)
                        .message("Successfully ingested PDF files with category: " + category)
                        .build());
    }
}