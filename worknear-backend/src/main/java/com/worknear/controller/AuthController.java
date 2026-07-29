package com.worknear.controller;

import com.worknear.dto.request.*;
import com.worknear.dto.response.ApiResponse;
import com.worknear.dto.response.AuthResponse;
import com.worknear.entity.User;
import com.worknear.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * REST controller for authentication: login, register (customer/worker),
 * OTP verification, password reset, token refresh, and current user profile.
 */
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    /** Login with email/phone and password. Returns JWT access + refresh tokens. */
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(ApiResponse.success("Login successful", response));
    }

    /** Register a new customer account. */
    @PostMapping("/register/customer")
    public ResponseEntity<ApiResponse<AuthResponse>> registerCustomer(
            @Valid @RequestBody RegisterCustomerRequest request) {
        AuthResponse response = authService.registerCustomer(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Customer registered successfully", response));
    }

    /** Register a new worker account. Starts with PENDING verification. */
    @PostMapping("/register/worker")
    public ResponseEntity<ApiResponse<AuthResponse>> registerWorker(
            @Valid @RequestBody RegisterWorkerRequest request) {
        AuthResponse response = authService.registerWorker(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Worker registered. Pending admin verification.", response));
    }

    /**
     * OTP verification endpoint.
     * In production, validate against stored OTP. Demo: any 6-digit OTP succeeds.
     */
    @PostMapping("/verify-otp")
    public ResponseEntity<ApiResponse<String>> verifyOtp(
            @RequestParam String phone, @RequestParam String otp) {
        if (otp != null && otp.matches("^[0-9]{6}$")) {
            return ResponseEntity.ok(ApiResponse.success("OTP verified successfully", "verified"));
        }
        return ResponseEntity.badRequest().body(ApiResponse.error("Invalid OTP. Must be 6 digits."));
    }

    /**
     * Initiate forgot password flow — sends OTP to registered email.
     */
    @PostMapping("/forgot-password")
    public ResponseEntity<ApiResponse<String>> forgotPassword(
            @Valid @RequestBody ForgotPasswordRequest request) {
        authService.forgotPassword(request);
        // Always return success message to prevent email enumeration
        return ResponseEntity.ok(ApiResponse.success(
                "If an account exists with this email, an OTP has been sent.", null));
    }

    /**
     * Reset password using OTP received via email.
     */
    @PostMapping("/reset-password")
    public ResponseEntity<ApiResponse<String>> resetPassword(
            @Valid @RequestBody ResetPasswordRequest request) {
        authService.resetPassword(request);
        return ResponseEntity.ok(ApiResponse.success("Password reset successfully. Please log in.", null));
    }

    /**
     * Change password while authenticated (requires current password).
     */
    @PostMapping("/change-password")
    public ResponseEntity<ApiResponse<String>> changePassword(
            @Valid @RequestBody ChangePasswordRequest request,
            @AuthenticationPrincipal User user) {
        authService.changePassword(user, request);
        return ResponseEntity.ok(ApiResponse.success("Password changed successfully", null));
    }

    /**
     * Refresh JWT access token using a valid refresh token.
     */
    @PostMapping("/refresh-token")
    public ResponseEntity<ApiResponse<AuthResponse>> refreshToken(
            @RequestBody Map<String, String> request) {
        String refreshToken = request.get("refreshToken");
        if (refreshToken == null || refreshToken.isBlank()) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Refresh token is required"));
        }
        AuthResponse response = authService.refreshToken(refreshToken);
        return ResponseEntity.ok(ApiResponse.success("Token refreshed", response));
    }

    /** Get current authenticated user's profile. */
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<Object>> getCurrentUser(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(ApiResponse.success(Map.of(
            "id", user.getId(),
            "email", user.getEmail(),
            "phone", user.getPhone(),
            "fullName", user.getFullName(),
            "role", user.getRole().name(),
            "profileImageUrl", user.getProfileImageUrl() != null ? user.getProfileImageUrl() : "",
            "isEmailVerified", Boolean.TRUE.equals(user.getIsEmailVerified()),
            "isPhoneVerified", Boolean.TRUE.equals(user.getIsPhoneVerified())
        )));
    }

    /** Secure logout hint — client should discard the token. */
    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<String>> logout() {
        // JWT is stateless; client must discard token.
        // For full invalidation, implement a token blacklist (Redis recommended).
        return ResponseEntity.ok(ApiResponse.success("Logged out successfully. Please discard your token.", null));
    }
}
