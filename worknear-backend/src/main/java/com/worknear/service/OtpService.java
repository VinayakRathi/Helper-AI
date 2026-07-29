package com.worknear.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * In-memory OTP service for phone and email verification.
 *
 * Production note: replace with Redis + actual SMS/email provider (Twilio, SendGrid).
 * OTPs expire after 5 minutes. Max 3 resend attempts per key within the window.
 */
@Slf4j
@Service
public class OtpService {

    private static final int OTP_EXPIRY_MINUTES = 5;
    private static final int MAX_RESEND_ATTEMPTS = 3;

    // key → OtpEntry (phone or email as key)
    private final Map<String, OtpEntry> store = new ConcurrentHashMap<>();

    /** Generate and store (or log) an OTP for the given identifier. Returns the OTP for dev/demo. */
    public String generateAndSend(String identifier) {
        OtpEntry existing = store.get(identifier);

        // Rate-limit: block if max resends reached within current window
        if (existing != null && existing.resendCount >= MAX_RESEND_ATTEMPTS
                && LocalDateTime.now().isBefore(existing.expiry)) {
            throw new IllegalStateException("Too many OTP requests. Please wait before trying again.");
        }

        String otp = String.format("%06d", new SecureRandom().nextInt(999999));
        int resendCount = (existing != null) ? existing.resendCount + 1 : 1;

        store.put(identifier, new OtpEntry(otp, LocalDateTime.now().plusMinutes(OTP_EXPIRY_MINUTES), resendCount));

        // In production: send via SMS/email provider
        log.info("[OTP] identifier={} otp={} (send via provider in production)", identifier, otp);

        return otp; // return for demo — remove in production
    }

    /** Verify OTP. Returns true if valid, throws on failure. */
    public boolean verify(String identifier, String inputOtp) {
        OtpEntry entry = store.get(identifier);
        if (entry == null) {
            throw new IllegalArgumentException("No OTP sent for this identifier. Please request one.");
        }
        if (LocalDateTime.now().isAfter(entry.expiry)) {
            store.remove(identifier);
            throw new IllegalArgumentException("OTP expired. Please request a new one.");
        }
        if (!entry.otp.equals(inputOtp)) {
            throw new IllegalArgumentException("Invalid OTP. Please check and try again.");
        }
        store.remove(identifier); // single-use
        return true;
    }

    private record OtpEntry(String otp, LocalDateTime expiry, int resendCount) {}
}
