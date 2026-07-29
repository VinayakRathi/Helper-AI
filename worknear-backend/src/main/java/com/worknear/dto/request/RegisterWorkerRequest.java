package com.worknear.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.util.List;

/**
 * Worker registration DTO — production-ready with full Bean Validation.
 * Every field validated server-side (never trust the frontend alone).
 */
@Data
public class RegisterWorkerRequest {

    // ── Step 1: Personal Info ──────────────────────────────────────────────
    @NotBlank(message = "Full name is required")
    @Pattern(regexp = "^[A-Za-z ]{3,50}$",
        message = "Enter a valid full name (letters and spaces, 3–50 chars)")
    private String fullName;

    @NotBlank(message = "Mobile number is required")
    @Pattern(regexp = "^[6-9]\\d{9}$",
        message = "Enter a valid 10-digit mobile number")
    private String phone;

    @NotBlank(message = "Email is required")
    @Email(message = "Enter a valid email address")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 8, max = 16, message = "Password must be 8–16 characters")
    @Pattern(
        regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&]).{8,16}$",
        message = "Password must contain uppercase, lowercase, number, and special character"
    )
    private String password;

    // Address sub-fields (assembled into one address on backend)
    @NotBlank(message = "House number is required")
    private String houseNumber;

    @NotBlank(message = "Street is required")
    private String street;

    @NotBlank(message = "Area is required")
    private String area;

    private String landmark;          // optional

    @NotBlank(message = "City is required")
    @Pattern(regexp = "^[A-Za-z ]+$", message = "City must contain only letters")
    private String city;

    @NotBlank(message = "District is required")
    private String district;

    @NotBlank(message = "State is required")
    private String state;

    @NotBlank(message = "PIN code is required")
    @Pattern(regexp = "^[1-9][0-9]{5}$", message = "Enter a valid 6-digit PIN code")
    private String pinCode;

    // Computed full address (assembled before sending)
    private String address;

    @DecimalMin(value = "-90.0")  @DecimalMax(value = "90.0")
    private Double latitude;

    @DecimalMin(value = "-180.0") @DecimalMax(value = "180.0")
    private Double longitude;

    // ── Step 2: Documents (URLs from file upload) ──────────────────────────
    @NotBlank(message = "Profile photo is required")
    private String profilePhotoUrl;

    @NotBlank(message = "Aadhaar front is required")
    private String aadhaarFrontUrl;

    @NotBlank(message = "Aadhaar back is required")
    private String aadhaarBackUrl;

    @NotBlank(message = "PAN card is required")
    private String panCardUrl;

    @NotBlank(message = "Police verification certificate is required")
    private String policeVerificationUrl;

    @NotBlank(message = "Bank passbook or cancelled cheque is required")
    private String bankPassbookUrl;

    @NotBlank(message = "Aadhaar number is required")
    @Pattern(regexp = "^[0-9]{12}$", message = "Aadhaar must be exactly 12 digits")
    private String aadhaarNumber;

    @NotBlank(message = "PAN number is required")
    @Pattern(regexp = "^[A-Z]{5}[0-9]{4}[A-Z]$", message = "PAN must be in format: ABCDE1234F")
    private String panNumber;

    // ── Step 3: Skills & Languages ─────────────────────────────────────────
    @NotNull(message = "Select at least one skill")
    @Size(min = 1, message = "Select at least one skill")
    private List<String> skills;

    @NotNull(message = "Select at least one language")
    @Size(min = 1, message = "Select at least one language")
    private List<String> languages;

    private String experience;

    // ── Step 4: Bank Details ───────────────────────────────────────────────
    @NotBlank(message = "Account holder name is required")
    @Pattern(regexp = "^[A-Za-z ]+$", message = "Account holder name must contain only letters")
    private String accountHolderName;

    @NotBlank(message = "Bank name is required")
    private String bankName;

    @NotBlank(message = "Branch name is required")
    private String branchName;

    @NotBlank(message = "Account number is required")
    @Pattern(regexp = "^\\d{9,18}$", message = "Account number must be 9–18 digits")
    private String accountNumber;

    @NotBlank(message = "Confirm account number is required")
    private String confirmAccountNumber;

    @NotBlank(message = "IFSC code is required")
    @Pattern(regexp = "^[A-Z]{4}0[A-Z0-9]{6}$", message = "IFSC must be in format: SBIN0001234")
    private String ifscCode;

    @Pattern(regexp = "^[a-zA-Z0-9.\\-_]{2,256}@[a-zA-Z]{2,64}$",
        message = "Invalid UPI ID format")
    private String upiId;
}
