package com.worknear.controller;

import com.worknear.dto.response.ApiResponse;
import com.worknear.service.OtpService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * OTP endpoints for phone and email verification during worker registration.
 * Separate from auth endpoints to keep concerns clean.
 */
@RestController
@RequestMapping("/api/otp")
@RequiredArgsConstructor
public class OtpController {

    private final OtpService otpService;

    /** Send OTP to phone or email. Returns OTP in response for demo only — remove in production. */
    @PostMapping("/send")
    public ResponseEntity<ApiResponse<Map<String, String>>> sendOtp(
            @RequestParam String identifier,
            @RequestParam(defaultValue = "phone") String type) {
        String otp = otpService.generateAndSend(identifier);
        // Demo: return otp. Production: return only success message
        return ResponseEntity.ok(ApiResponse.success("OTP sent successfully",
                Map.of("message", "OTP sent to " + type, "otp", otp)));
    }

    /** Verify OTP for a given identifier. */
    @PostMapping("/verify")
    public ResponseEntity<ApiResponse<String>> verifyOtp(
            @RequestParam String identifier,
            @RequestParam String otp) {
        otpService.verify(identifier, otp);
        return ResponseEntity.ok(ApiResponse.success("Verified successfully", "verified"));
    }
}
