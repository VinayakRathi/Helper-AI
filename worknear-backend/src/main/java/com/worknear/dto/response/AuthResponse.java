package com.worknear.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

/** JWT authentication response. */
@Data
@Builder
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private String refreshToken;
    private String role;
    private Long userId;
    private String fullName;
    private String email;
    private String message;
}
