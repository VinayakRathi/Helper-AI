package com.worknear.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

/**
 * Login request DTO.
 * Supports email or phone as identifier, with optional rememberMe.
 */
@Data
public class LoginRequest {

    /** Email or phone number — at least one must be provided. */
    private String email;
    private String emailOrPhone;

    @NotBlank(message = "Password is required")
    private String password;

    /** When true, a longer-lived refresh token is issued. */
    private boolean rememberMe = false;

    /** Resolve identifier from email or emailOrPhone field. */
    public String getUsername() {
        if (email != null && !email.isBlank()) return email.trim();
        if (emailOrPhone != null && !emailOrPhone.isBlank()) return emailOrPhone.trim();
        return "";
    }
}
