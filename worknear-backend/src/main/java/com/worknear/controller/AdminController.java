package com.worknear.controller;

import com.worknear.dto.response.ApiResponse;
import com.worknear.entity.User;
import com.worknear.entity.Worker;
import com.worknear.enums.*;
import com.worknear.exception.ResourceNotFoundException;
import com.worknear.repository.*;
import com.worknear.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

/**
 * Admin REST controller: dashboard stats, worker verification queue,
 * approve/reject/suspend/ban/restore, reports, and user management.
 *
 * All endpoints require ADMIN role (enforced at class level).
 */
@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final UserRepository userRepository;
    private final WorkerRepository workerRepository;
    private final TaskRepository taskRepository;
    private final PaymentRepository paymentRepository;
    private final NotificationService notificationService;

    // ===================== DASHBOARD =====================

    /** Aggregate statistics for admin dashboard. */
    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDashboard() {
        return ResponseEntity.ok(ApiResponse.success(Map.of(
            "totalCustomers", userRepository.countByRole(Role.CUSTOMER),
            "totalWorkers", userRepository.countByRole(Role.WORKER),
            "verifiedWorkers", workerRepository.countByIsVerifiedTrue(),
            "pendingVerification", workerRepository.countByVerificationStatus(VerificationStatus.PENDING),
            "rejectedWorkers", workerRepository.countByVerificationStatus(VerificationStatus.REJECTED),
            "totalTasks", taskRepository.count(),
            "completedTasks", taskRepository.countByStatus(TaskStatus.COMPLETED),
            "activeTasks", taskRepository.countByStatus(TaskStatus.IN_PROGRESS),
            "activeUsers", userRepository.countByIsActiveTrue(),
            "completedPayments", paymentRepository.countByStatus(PaymentStatus.COMPLETED)
        )));
    }

    // ===================== WORKER VERIFICATION QUEUE =====================

    /** Get all workers pending verification. */
    @GetMapping("/verifications/pending")
    public ResponseEntity<ApiResponse<List<Worker>>> getPendingVerifications() {
        return ResponseEntity.ok(ApiResponse.success(
            workerRepository.findByVerificationStatus(VerificationStatus.PENDING)));
    }

    /** Get all workers with a specific verification status. */
    @GetMapping("/verifications")
    public ResponseEntity<ApiResponse<List<Worker>>> getVerificationsByStatus(
            @RequestParam(defaultValue = "PENDING") String status) {
        VerificationStatus vs;
        try {
            vs = VerificationStatus.valueOf(status.toUpperCase());
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Invalid status: " + status));
        }
        return ResponseEntity.ok(ApiResponse.success(workerRepository.findByVerificationStatus(vs)));
    }

    /**
     * Approve a worker.
     * Sets: is_verified=true, verification_status=APPROVED, availability=true, verified_at=now.
     */
    @PutMapping("/verify-worker/{workerId}/approve")
    public ResponseEntity<ApiResponse<Worker>> approveWorker(@PathVariable Long workerId) {
        Worker worker = getWorkerOrThrow(workerId);

        worker.setIsVerified(true);
        worker.setVerificationStatus(VerificationStatus.APPROVED);
        worker.setAvailability(true);
        worker.setVerifiedAt(LocalDateTime.now());
        worker.setVerificationNotes(null);
        worker.setRejectionReason(null);
        workerRepository.save(worker);

        // Notify worker
        User workerUser = worker.getUser();
        if (workerUser != null) {
            notificationService.createNotification(
                workerUser,
                "✅ Verification Approved!",
                "Congratulations! Your profile has been verified. You can now receive tasks.",
                NotificationType.SYSTEM
            );
        }

        return ResponseEntity.ok(ApiResponse.success("Worker approved and activated", worker));
    }

    /**
     * Reject a worker.
     * Sets: is_verified=false, verification_status=REJECTED, availability=false.
     * Stores rejection reason for worker communication.
     */
    @PutMapping("/verify-worker/{workerId}/reject")
    public ResponseEntity<ApiResponse<Worker>> rejectWorker(
            @PathVariable Long workerId,
            @RequestParam(required = false) String reason) {
        Worker worker = getWorkerOrThrow(workerId);

        worker.setIsVerified(false);
        worker.setVerificationStatus(VerificationStatus.REJECTED);
        worker.setAvailability(false);
        worker.setRejectionReason(reason);
        worker.setVerificationNotes("Rejected: " + (reason != null ? reason : "Documents not satisfactory"));
        workerRepository.save(worker);

        // Notify worker
        User workerUser = worker.getUser();
        if (workerUser != null) {
            notificationService.createNotification(
                workerUser,
                "❌ Verification Rejected",
                "Your verification was rejected. Reason: " + (reason != null ? reason : "Documents not satisfactory") +
                ". Please re-upload valid documents.",
                NotificationType.SYSTEM
            );
        }

        return ResponseEntity.ok(ApiResponse.success("Worker rejected", worker));
    }

    /**
     * Suspend a worker temporarily.
     * Deactivates account while preserving all data and verification status.
     */
    @PutMapping("/verify-worker/{workerId}/suspend")
    public ResponseEntity<ApiResponse<Worker>> suspendWorker(
            @PathVariable Long workerId,
            @RequestParam(required = false) String reason) {
        Worker worker = getWorkerOrThrow(workerId);
        worker.setAvailability(false);
        worker.setVerificationNotes("Suspended: " + (reason != null ? reason : "Policy violation"));
        workerRepository.save(worker);

        // Deactivate user account
        User workerUser = worker.getUser();
        if (workerUser != null) {
            workerUser.setIsActive(false);
            userRepository.save(workerUser);
            notificationService.createNotification(
                workerUser,
                "⚠️ Account Suspended",
                "Your account has been suspended. Reason: " + (reason != null ? reason : "Policy violation") +
                ". Contact support to appeal.",
                NotificationType.SYSTEM
            );
        }

        return ResponseEntity.ok(ApiResponse.success("Worker suspended", worker));
    }

    /**
     * Permanently ban a worker.
     * Deactivates account and marks verification as REJECTED.
     */
    @PutMapping("/verify-worker/{workerId}/ban")
    public ResponseEntity<ApiResponse<Worker>> banWorker(
            @PathVariable Long workerId,
            @RequestParam(required = false) String reason) {
        Worker worker = getWorkerOrThrow(workerId);
        worker.setIsVerified(false);
        worker.setAvailability(false);
        worker.setVerificationStatus(VerificationStatus.REJECTED);
        worker.setRejectionReason("BANNED: " + (reason != null ? reason : "Serious policy violation"));
        worker.setVerificationNotes("Permanently banned: " + (reason != null ? reason : "Serious policy violation"));
        workerRepository.save(worker);

        // Permanently deactivate user
        User workerUser = worker.getUser();
        if (workerUser != null) {
            workerUser.setIsActive(false);
            userRepository.save(workerUser);
        }

        return ResponseEntity.ok(ApiResponse.success("Worker banned", worker));
    }

    /**
     * Restore a suspended worker — re-enables their account.
     * Note: Re-verification may be required depending on why they were suspended.
     */
    @PutMapping("/verify-worker/{workerId}/restore")
    public ResponseEntity<ApiResponse<Worker>> restoreWorker(@PathVariable Long workerId) {
        Worker worker = getWorkerOrThrow(workerId);

        // Restore to PENDING so admin can re-review if needed, or directly APPROVED
        boolean wasApproved = worker.getVerificationStatus() == VerificationStatus.APPROVED
                || Boolean.TRUE.equals(worker.getIsVerified());

        if (wasApproved) {
            worker.setIsVerified(true);
            worker.setAvailability(true);
            worker.setVerificationStatus(VerificationStatus.APPROVED);
        } else {
            worker.setVerificationStatus(VerificationStatus.PENDING);
        }
        worker.setVerificationNotes("Restored by admin");
        worker.setRejectionReason(null);
        workerRepository.save(worker);

        User workerUser = worker.getUser();
        if (workerUser != null) {
            workerUser.setIsActive(true);
            userRepository.save(workerUser);
            notificationService.createNotification(
                workerUser,
                "✅ Account Restored",
                "Your account has been restored. You can log in and continue working.",
                NotificationType.SYSTEM
            );
        }

        return ResponseEntity.ok(ApiResponse.success("Worker restored", worker));
    }

    // ===================== USER MANAGEMENT =====================

    /** View all users (all roles). */
    @GetMapping("/users")
    public ResponseEntity<ApiResponse<java.util.List<User>>> getAllUsers() {
        return ResponseEntity.ok(ApiResponse.success(userRepository.findAll()));
    }

    /** View users by role. */
    @GetMapping("/users/role/{role}")
    public ResponseEntity<ApiResponse<java.util.List<User>>> getUsersByRole(@PathVariable String role) {
        try {
            Role r = Role.valueOf(role.toUpperCase());
            return ResponseEntity.ok(ApiResponse.success(userRepository.findByRole(r)));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Invalid role: " + role));
        }
    }

    /** Toggle user active status (enable / disable). */
    @PutMapping("/users/{userId}/toggle-active")
    public ResponseEntity<ApiResponse<String>> toggleUserActive(@PathVariable Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        user.setIsActive(!Boolean.TRUE.equals(user.getIsActive()));
        userRepository.save(user);
        String status = Boolean.TRUE.equals(user.getIsActive()) ? "activated" : "deactivated";
        return ResponseEntity.ok(ApiResponse.success("User " + status, status));
    }

    // ===================== REPORTS =====================

    /** Basic analytics report. */
    @GetMapping("/reports")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getReports() {
        return ResponseEntity.ok(ApiResponse.success(Map.of(
            "totalTasks", taskRepository.count(),
            "completedTasks", taskRepository.countByStatus(TaskStatus.COMPLETED),
            "cancelledTasks", taskRepository.countByStatus(TaskStatus.CANCELLED),
            "totalPayments", paymentRepository.count(),
            "completedPayments", paymentRepository.countByStatus(PaymentStatus.COMPLETED),
            "totalWorkers", workerRepository.count(),
            "verifiedWorkers", workerRepository.countByIsVerifiedTrue(),
            "pendingVerifications", workerRepository.countByVerificationStatus(VerificationStatus.PENDING)
        )));
    }

    // --- Helper ---
    private Worker getWorkerOrThrow(Long workerId) {
        return workerRepository.findById(workerId)
                .orElseThrow(() -> new ResourceNotFoundException("Worker", "id", workerId));
    }
}

