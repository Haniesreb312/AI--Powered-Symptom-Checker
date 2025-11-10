package com.healthai.healthaibackend.controller.model;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class HealthAiResponse {
    boolean success;
    String message;
}
