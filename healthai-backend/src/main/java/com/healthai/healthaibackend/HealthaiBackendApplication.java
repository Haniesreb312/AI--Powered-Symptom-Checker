package com.healthai.healthaibackend;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Info;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@OpenAPIDefinition(
        info = @Info(
                title = "HealthAI API",
                version = "1.0",
                description = "API documentation for HealthAI backend"
        )
)
public class HealthaiBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(HealthaiBackendApplication.class, args);
    }

}
