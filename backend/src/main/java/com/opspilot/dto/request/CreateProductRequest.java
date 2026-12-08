package com.opspilot.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record CreateProductRequest(
    @NotBlank @Size(max = 60) String sku,
    @NotBlank @Size(max = 180) String name,
    @Size(max = 100) String category,
    @NotNull @DecimalMin(value = "0.0", inclusive = false) BigDecimal unitPrice
) {}
