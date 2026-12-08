package com.opspilot.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateCustomerRequest(
    @NotBlank @Size(max = 160) String fullName,
    @NotBlank @Email @Size(max = 190) String email,
    @Size(max = 30) String phone
) {}
