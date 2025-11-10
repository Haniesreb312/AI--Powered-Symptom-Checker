package com.healthai.healthaibackend.dto;

import lombok.Builder;

@Builder
public record UserDTO(String email, String firstName, String lastName) {
}
