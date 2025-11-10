package com.healthai.healthaibackend.controller.model;

import lombok.Builder;

@Builder
public record QueryRequest(String question, String category, Integer topK, Double threshold) {}

