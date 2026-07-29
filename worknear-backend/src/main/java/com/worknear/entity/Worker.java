package com.worknear.entity;

import com.worknear.enums.VerificationStatus;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Worker profile with KYC documents, skills, earnings tracking.
 */
@Entity
@Table(name = "workers")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Worker {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(name = "aadhaar_number", length = 20)
    private String aadhaarNumber;

    @Column(name = "pan_number", length = 15)
    private String panNumber;

    @Column(name = "police_cert_url", length = 500)
    private String policeCertUrl;

    @Column(name = "selfie_url", length = 500)
    private String selfieUrl;

    @Column(columnDefinition = "TEXT")
    private String address;

    @Column(precision = 10, scale = 8)
    private BigDecimal latitude;

    @Column(precision = 11, scale = 8)
    private BigDecimal longitude;

    // Bank details
    @Column(name = "bank_name", length = 100)
    private String bankName;

    @Column(name = "account_number", length = 30)
    private String accountNumber;

    @Column(name = "ifsc_code", length = 15)
    private String ifscCode;

    @Column(name = "upi_id", length = 100)
    private String upiId;

    // Skills & languages stored as JSON arrays
    @Column(columnDefinition = "JSON")
    private String skills;

    @Column(columnDefinition = "JSON")
    private String languages;

    @Column(length = 50)
    private String experience;

    @Builder.Default
    private Boolean availability = false;

    @Column(name = "availability_hours", columnDefinition = "JSON")
    private String availabilityHours;

    // Verification
    @Column(name = "is_verified")
    @Builder.Default
    private Boolean isVerified = false;

    @Enumerated(EnumType.STRING)
    @Column(name = "verification_status")
    @Builder.Default
    private VerificationStatus verificationStatus = VerificationStatus.PENDING;

    @Column(name = "verification_notes", columnDefinition = "TEXT")
    private String verificationNotes;

    /** Reason stored separately for admin rejection communication. */
    @Column(name = "rejection_reason", columnDefinition = "TEXT")
    private String rejectionReason;

    @Column(name = "verified_at")
    private LocalDateTime verifiedAt;

    // Performance metrics
    @Column(precision = 3, scale = 2)
    @Builder.Default
    private BigDecimal rating = BigDecimal.ZERO;

    @Column(name = "total_ratings")
    @Builder.Default
    private Integer totalRatings = 0;

    @Column(name = "completed_tasks")
    @Builder.Default
    private Integer completedTasks = 0;

    @Column(name = "performance_score")
    @Builder.Default
    private Integer performanceScore = 0;

    // Earnings
    @Column(name = "earnings_total", precision = 12, scale = 2)
    @Builder.Default
    private BigDecimal earningsTotal = BigDecimal.ZERO;

    @Column(name = "earnings_today", precision = 10, scale = 2)
    @Builder.Default
    private BigDecimal earningsToday = BigDecimal.ZERO;

    @Column(name = "earnings_week", precision = 10, scale = 2)
    @Builder.Default
    private BigDecimal earningsWeek = BigDecimal.ZERO;

    @Column(name = "earnings_month", precision = 12, scale = 2)
    @Builder.Default
    private BigDecimal earningsMonth = BigDecimal.ZERO;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
