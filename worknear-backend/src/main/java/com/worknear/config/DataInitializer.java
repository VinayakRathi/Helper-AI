package com.worknear.config;

import com.worknear.entity.Customer;
import com.worknear.entity.User;
import com.worknear.entity.Wallet;
import com.worknear.entity.Worker;
import com.worknear.enums.Role;
import com.worknear.enums.VerificationStatus;
import com.worknear.repository.CustomerRepository;
import com.worknear.repository.UserRepository;
import com.worknear.repository.WalletRepository;
import com.worknear.repository.WorkerRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

/**
 * Seeds default production accounts on first startup.
 * Uses existsByEmail guard — never creates duplicates.
 * Passwords are BCrypt-hashed (strength 12 via SecurityConfig).
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository     userRepository;
    private final CustomerRepository customerRepository;
    private final WorkerRepository   workerRepository;
    private final WalletRepository   walletRepository;
    private final PasswordEncoder    passwordEncoder;

    @Override
    public void run(String... args) {
        seedAdmin();
        seedCustomer();
        seedWorker();
    }

    // ── Admin ─────────────────────────────────────────────────────────────────

    private void seedAdmin() {
        final String email = "admin@helpmateai.com";
        if (userRepository.existsByEmail(email)) return;

        User admin = User.builder()
                .email(email)
                .phone("9000000001")
                .passwordHash(passwordEncoder.encode("Admin@123"))
                .role(Role.ADMIN)
                .fullName("HelpMate Admin")
                .isActive(true)
                .isEmailVerified(true)
                .isPhoneVerified(true)
                .build();
        admin = userRepository.save(admin);
        walletRepository.save(Wallet.builder().user(admin).balance(BigDecimal.ZERO).build());
        log.info("✅ Admin account seeded: {}", email);
    }

    // ── Customer ──────────────────────────────────────────────────────────────

    private void seedCustomer() {
        final String email = "customer@helpmateai.com";
        if (userRepository.existsByEmail(email)) return;

        User user = User.builder()
                .email(email)
                .phone("9000000002")
                .passwordHash(passwordEncoder.encode("Customer@123"))
                .role(Role.CUSTOMER)
                .fullName("Demo Customer")
                .isActive(true)
                .isEmailVerified(true)
                .isPhoneVerified(true)
                .build();
        user = userRepository.save(user);

        customerRepository.save(Customer.builder()
                .user(user)
                .address("Mumbai, Maharashtra")
                .latitude(BigDecimal.valueOf(19.0760))
                .longitude(BigDecimal.valueOf(72.8777))
                .build());

        walletRepository.save(Wallet.builder().user(user).balance(BigDecimal.ZERO).build());
        log.info("✅ Customer account seeded: {}", email);
    }

    // ── Worker ────────────────────────────────────────────────────────────────

    private void seedWorker() {
        final String email = "worker@helpmateai.com";
        if (userRepository.existsByEmail(email)) return;

        User user = User.builder()
                .email(email)
                .phone("9000000003")
                .passwordHash(passwordEncoder.encode("Worker@123"))
                .role(Role.WORKER)
                .fullName("Demo Worker")
                .isActive(true)
                .isEmailVerified(true)
                .isPhoneVerified(true)
                .build();
        user = userRepository.save(user);

        workerRepository.save(Worker.builder()
                .user(user)
                .address("Mumbai, Maharashtra")
                .latitude(BigDecimal.valueOf(19.0760))
                .longitude(BigDecimal.valueOf(72.8777))
                .isVerified(true)
                .verificationStatus(VerificationStatus.APPROVED)
                .availability(true)
                .rating(BigDecimal.valueOf(4.9))
                .completedTasks(0)
                .earningsToday(BigDecimal.ZERO)
                .earningsMonth(BigDecimal.ZERO)
                .earningsTotal(BigDecimal.ZERO)
                .skills("[\"Cleaning\",\"Cooking\",\"Gardening\"]")
                .languages("[\"Hindi\",\"English\"]")
                .build());

        walletRepository.save(Wallet.builder().user(user).balance(BigDecimal.ZERO).build());
        log.info("✅ Worker account seeded: {}", email);
    }
}
