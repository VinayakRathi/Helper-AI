package com.worknear.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.worknear.config.JwtService;
import com.worknear.dto.request.*;
import com.worknear.dto.response.AuthResponse;
import com.worknear.entity.*;
import com.worknear.enums.Role;
import com.worknear.exception.ResourceNotFoundException;
import com.worknear.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.LockedException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.security.SecureRandom;
import java.time.LocalDateTime;

/**
 * Handles user registration, login, JWT token management,
 * account lockout after failed attempts, and password reset.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private static final int MAX_FAILED_ATTEMPTS = 5;
    private static final int LOCK_DURATION_MINUTES = 15;
    private static final int REMEMBER_ME_MULTIPLIER = 7; // multiply refresh token life

    private final UserRepository userRepository;
    private final CustomerRepository customerRepository;
    private final WorkerRepository workerRepository;
    private final WalletRepository walletRepository;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final ObjectMapper objectMapper;

    /**
     * Authenticate user and return JWT tokens.
     * Locks account after MAX_FAILED_ATTEMPTS consecutive failures.
     */
    @Transactional
    public AuthResponse login(LoginRequest request) {
        String identifier = request.getUsername();
        if (identifier.isBlank()) {
            throw new IllegalArgumentException("Email or phone is required");
        }

        User user = userRepository.findByEmail(identifier)
                .orElseGet(() -> userRepository.findByPhone(identifier)
                        .orElseThrow(() -> new ResourceNotFoundException("User", "identifier", identifier)));

        // Check account lock
        if (user.getLockedUntil() != null && LocalDateTime.now().isBefore(user.getLockedUntil())) {
            long minutesLeft = java.time.Duration.between(LocalDateTime.now(), user.getLockedUntil()).toMinutes() + 1;
            throw new LockedException("Account locked due to too many failed attempts. Try again in " + minutesLeft + " minute(s).");
        }

        // Check active status
        if (!Boolean.TRUE.equals(user.getIsActive())) {
            throw new LockedException("Account is disabled. Contact support.");
        }

        // Workers must be admin-approved before they can log in
        if (user.getRole() == Role.WORKER) {
            workerRepository.findByUserId(user.getId()).ifPresent(worker -> {
                if (!Boolean.TRUE.equals(worker.getIsVerified())
                        || worker.getVerificationStatus() != com.worknear.enums.VerificationStatus.APPROVED) {
                    throw new LockedException(
                        "Your account is pending admin verification. You will be notified once approved.");
                }
            });
        }

        // Attempt authentication
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(user.getEmail(), request.getPassword()));
        } catch (BadCredentialsException ex) {
            handleFailedLogin(user);
            throw ex;
        }

        // Reset failed attempts on success
        if (user.getFailedLoginAttempts() != null && user.getFailedLoginAttempts() > 0) {
            user.setFailedLoginAttempts(0);
            user.setLockedUntil(null);
        }
        user.setLastLoginAt(LocalDateTime.now());
        userRepository.save(user);

        String token = jwtService.generateToken(user);
        // rememberMe extends the refresh token expiry on client side (backend issues same token, client stores longer)
        String refreshToken = request.isRememberMe()
                ? jwtService.generateLongRefreshToken(user)
                : jwtService.generateRefreshToken(user);

        log.info("User logged in: {} ({})", user.getEmail(), user.getRole());

        return buildAuthResponse(user, token, refreshToken, "Login successful");
    }

    /**
     * Register a new customer.
     */
    @Transactional
    public AuthResponse registerCustomer(RegisterCustomerRequest request) {
        validateUniqueUser(request.getEmail(), request.getPhone());

        User user = User.builder()
                .email(request.getEmail().toLowerCase().trim())
                .phone(request.getPhone().trim())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .role(Role.CUSTOMER)
                .fullName(request.getFullName().trim())
                .isActive(true)
                .build();
        user = userRepository.save(user);

        Customer customer = Customer.builder()
                .user(user)
                .address(request.getAddress())
                .latitude(request.getLatitude() != null ? BigDecimal.valueOf(request.getLatitude()) : null)
                .longitude(request.getLongitude() != null ? BigDecimal.valueOf(request.getLongitude()) : null)
                .build();
        customerRepository.save(customer);

        createWallet(user);

        String token = jwtService.generateToken(user);
        String refreshToken = jwtService.generateRefreshToken(user);

        log.info("Customer registered: {}", user.getEmail());
        return buildAuthResponse(user, token, refreshToken, "Customer registered successfully");
    }

    /**
     * Register a new worker with KYC data.
     * Worker starts with PENDING verification — cannot receive tasks until APPROVED.
     */
    @Transactional
    public AuthResponse registerWorker(RegisterWorkerRequest request) {
        validateUniqueUser(request.getEmail(), request.getPhone());

        User user = User.builder()
                .email(request.getEmail().toLowerCase().trim())
                .phone(request.getPhone().trim())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .role(Role.WORKER)
                .fullName(request.getFullName().trim())
                .isActive(true)
                .build();
        user = userRepository.save(user);

        Worker worker = Worker.builder()
                .user(user)
                .address(request.getAddress())
                .latitude(request.getLatitude() != null ? BigDecimal.valueOf(request.getLatitude()) : null)
                .longitude(request.getLongitude() != null ? BigDecimal.valueOf(request.getLongitude()) : null)
                .aadhaarNumber(request.getAadhaarNumber())
                .panNumber(request.getPanNumber().toUpperCase())
                .bankName(request.getBankName())
                .accountNumber(request.getAccountNumber())
                .ifscCode(request.getIfscCode().toUpperCase())
                .upiId(request.getUpiId())
                .skills(toJson(request.getSkills()))
                .languages(toJson(request.getLanguages()))
                .experience(request.getExperience())
                .availabilityHours(null)
                // Security defaults: NOT available, NOT verified, PENDING approval
                .isVerified(false)
                .availability(false)
                .build();
        workerRepository.save(worker);

        createWallet(user);

        String token = jwtService.generateToken(user);
        String refreshToken = jwtService.generateRefreshToken(user);

        log.info("Worker registered (pending verification): {}", user.getEmail());
        return buildAuthResponse(user, token, refreshToken, "Worker registered. Verification pending admin approval.");
    }

    /**
     * Initiate password reset — generate OTP and store (in production, send via SMS/email).
     */
    @Transactional
    public void forgotPassword(ForgotPasswordRequest request) {
        User user = userRepository.findByEmail(request.getEmail().toLowerCase().trim())
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", request.getEmail()));

        String otp = generateOtp();
        user.setPasswordResetToken(otp);
        user.setPasswordResetTokenExpiry(LocalDateTime.now().plusMinutes(10));
        userRepository.save(user);

        // In production: send OTP via email/SMS service
        log.info("Password reset OTP for {} : {} (send via email/SMS in production)", user.getEmail(), otp);
    }

    /**
     * Reset password using OTP.
     */
    @Transactional
    public void resetPassword(ResetPasswordRequest request) {
        User user = userRepository.findByEmail(request.getEmail().toLowerCase().trim())
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", request.getEmail()));

        if (user.getPasswordResetToken() == null ||
                !user.getPasswordResetToken().equals(request.getOtp())) {
            throw new IllegalArgumentException("Invalid OTP");
        }
        if (user.getPasswordResetTokenExpiry() == null ||
                LocalDateTime.now().isAfter(user.getPasswordResetTokenExpiry())) {
            throw new IllegalArgumentException("OTP has expired. Please request a new one.");
        }

        user.setPasswordHash(passwordEncoder.encode(request.getNewPassword()));
        user.setPasswordResetToken(null);
        user.setPasswordResetTokenExpiry(null);
        user.setFailedLoginAttempts(0);
        user.setLockedUntil(null);
        userRepository.save(user);

        log.info("Password reset successful for: {}", user.getEmail());
    }

    /**
     * Change password while authenticated.
     */
    @Transactional
    public void changePassword(User user, ChangePasswordRequest request) {
        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPasswordHash())) {
            throw new IllegalArgumentException("Current password is incorrect");
        }
        if (passwordEncoder.matches(request.getNewPassword(), user.getPasswordHash())) {
            throw new IllegalArgumentException("New password must be different from current password");
        }
        user.setPasswordHash(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
        log.info("Password changed for user: {}", user.getEmail());
    }

    /** Refresh JWT token using a valid refresh token. */
    public AuthResponse refreshToken(String refreshToken) {
        String email = jwtService.extractUsername(refreshToken);
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

        if (!jwtService.isTokenValid(refreshToken, user)) {
            throw new IllegalArgumentException("Invalid or expired refresh token");
        }

        String newToken = jwtService.generateToken(user);
        String newRefresh = jwtService.generateRefreshToken(user);
        return buildAuthResponse(user, newToken, newRefresh, "Token refreshed");
    }

    /** Get user profile by ID. */
    public User getUserById(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
    }

    // --- Private helpers ---

    /** Increment failed login counter and lock if threshold reached. */
    private void handleFailedLogin(User user) {
        int attempts = (user.getFailedLoginAttempts() == null ? 0 : user.getFailedLoginAttempts()) + 1;
        user.setFailedLoginAttempts(attempts);
        if (attempts >= MAX_FAILED_ATTEMPTS) {
            user.setLockedUntil(LocalDateTime.now().plusMinutes(LOCK_DURATION_MINUTES));
            log.warn("Account locked for {} due to {} failed login attempts", user.getEmail(), attempts);
        }
        userRepository.save(user);
    }

    private void validateUniqueUser(String email, String phone) {
        if (userRepository.existsByEmail(email.toLowerCase().trim())) {
            throw new IllegalArgumentException("Email is already registered");
        }
        if (userRepository.existsByPhone(phone.trim())) {
            throw new IllegalArgumentException("Phone number is already registered");
        }
    }

    private void createWallet(User user) {
        Wallet wallet = Wallet.builder().user(user).balance(BigDecimal.ZERO).build();
        walletRepository.save(wallet);
    }

    private AuthResponse buildAuthResponse(User user, String token, String refreshToken, String message) {
        return AuthResponse.builder()
                .token(token)
                .refreshToken(refreshToken)
                .role(user.getRole().name())
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .message(message)
                .build();
    }

    private String toJson(Object obj) {
        if (obj == null) return null;
        try {
            return objectMapper.writeValueAsString(obj);
        } catch (JsonProcessingException e) {
            return null;
        }
    }

    /** Generate a 6-digit numeric OTP. */
    private String generateOtp() {
        SecureRandom random = new SecureRandom();
        return String.format("%06d", random.nextInt(999999));
    }
}
