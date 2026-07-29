package com.worknear.controller;

import com.worknear.dto.response.ApiResponse;
import com.worknear.entity.*;
import com.worknear.enums.AssignmentStatus;
import com.worknear.enums.VerificationStatus;
import com.worknear.exception.ResourceNotFoundException;
import com.worknear.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

/**
 * Worker-specific REST controller: availability, jobs, earnings, profile.
 *
 * Key security rule: unverified workers (verification_status != APPROVED or is_verified = false)
 * cannot toggle availability, accept jobs, or appear in nearby searches.
 */
@RestController
@RequestMapping("/api/workers")
@RequiredArgsConstructor
public class WorkerController {

    private final WorkerRepository workerRepository;
    private final TaskAssignmentRepository assignmentRepository;

    /**
     * Get nearby verified, available workers within a radius.
     * Only returns workers with is_verified=true AND availability=true.
     */
    @GetMapping("/nearby")
    public ResponseEntity<ApiResponse<List<Worker>>> getNearbyWorkers(
            @RequestParam double lat, @RequestParam double lng,
            @RequestParam(defaultValue = "5") double radiusKm) {
        double delta = radiusKm / 111.0;
        BigDecimal minLat = BigDecimal.valueOf(lat - delta);
        BigDecimal maxLat = BigDecimal.valueOf(lat + delta);
        BigDecimal minLng = BigDecimal.valueOf(lng - delta);
        BigDecimal maxLng = BigDecimal.valueOf(lng + delta);

        // findNearbyWorkers already filters: isVerified=true AND availability=true
        List<Worker> workers = workerRepository.findNearbyWorkers(minLat, maxLat, minLng, maxLng);
        return ResponseEntity.ok(ApiResponse.success(workers));
    }

    /**
     * Toggle worker availability.
     * Only allowed if worker is APPROVED and verified.
     */
    @PutMapping("/availability")
    @PreAuthorize("hasRole('WORKER')")
    public ResponseEntity<ApiResponse<Map<String, Object>>> toggleAvailability(
            @AuthenticationPrincipal User user) {
        Worker worker = workerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Worker", "userId", user.getId()));

        // Guard: only verified workers can go online
        if (!Boolean.TRUE.equals(worker.getIsVerified()) ||
                worker.getVerificationStatus() != VerificationStatus.APPROVED) {
            return ResponseEntity.badRequest().body(ApiResponse.error(
                "You cannot go online until your verification is approved by admin. " +
                "Current status: " + worker.getVerificationStatus()));
        }

        worker.setAvailability(!Boolean.TRUE.equals(worker.getAvailability()));
        workerRepository.save(worker);

        return ResponseEntity.ok(ApiResponse.success(Map.of(
            "available", worker.getAvailability(),
            "message", Boolean.TRUE.equals(worker.getAvailability()) ? "You are now online" : "You are now offline"
        )));
    }

    /** Get worker's assigned jobs. */
    @GetMapping("/jobs")
    @PreAuthorize("hasRole('WORKER')")
    public ResponseEntity<ApiResponse<List<TaskAssignment>>> getMyJobs(
            @AuthenticationPrincipal User user) {
        Worker worker = workerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Worker", "userId", user.getId()));

        // Unverified workers have no jobs
        if (!Boolean.TRUE.equals(worker.getIsVerified()) ||
                worker.getVerificationStatus() != VerificationStatus.APPROVED) {
            return ResponseEntity.ok(ApiResponse.success(List.of()));
        }

        List<TaskAssignment> jobs = assignmentRepository.findByWorkerIdOrderByCreatedAtDesc(worker.getId());
        return ResponseEntity.ok(ApiResponse.success(jobs));
    }

    /**
     * Accept a job.
     * Validates: worker exists, approved, verified, available, not already assigned.
     */
    @PutMapping("/jobs/{assignmentId}/accept")
    @PreAuthorize("hasRole('WORKER')")
    public ResponseEntity<ApiResponse<TaskAssignment>> acceptJob(
            @PathVariable Long assignmentId,
            @AuthenticationPrincipal User user) {

        Worker worker = workerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Worker", "userId", user.getId()));

        // Pre-condition checks
        if (!Boolean.TRUE.equals(worker.getIsVerified())) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Worker is not verified"));
        }
        if (worker.getVerificationStatus() != VerificationStatus.APPROVED) {
            return ResponseEntity.badRequest().body(ApiResponse.error(
                "Worker verification status is: " + worker.getVerificationStatus() + ". Only APPROVED workers can accept jobs."));
        }
        if (!Boolean.TRUE.equals(worker.getAvailability())) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Worker is not available (offline)"));
        }

        TaskAssignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Assignment", "id", assignmentId));

        // Ensure this assignment belongs to this worker
        if (!assignment.getWorker().getId().equals(worker.getId())) {
            return ResponseEntity.badRequest().body(ApiResponse.error("This assignment does not belong to you"));
        }

        // Prevent double-accept
        if (assignment.getStatus() == AssignmentStatus.ACCEPTED) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Job already accepted"));
        }

        assignment.setStatus(AssignmentStatus.ACCEPTED);
        assignment.setAcceptedAt(LocalDateTime.now());
        assignmentRepository.save(assignment);

        return ResponseEntity.ok(ApiResponse.success("Job accepted", assignment));
    }

    /** Reject a job. */
    @PutMapping("/jobs/{assignmentId}/reject")
    @PreAuthorize("hasRole('WORKER')")
    public ResponseEntity<ApiResponse<TaskAssignment>> rejectJob(
            @PathVariable Long assignmentId,
            @RequestParam(required = false) String reason,
            @AuthenticationPrincipal User user) {

        Worker worker = workerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Worker", "userId", user.getId()));

        TaskAssignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Assignment", "id", assignmentId));

        if (!assignment.getWorker().getId().equals(worker.getId())) {
            return ResponseEntity.badRequest().body(ApiResponse.error("This assignment does not belong to you"));
        }

        assignment.setStatus(AssignmentStatus.REJECTED);
        assignment.setCancelReason(reason);
        assignment.setCancelledAt(LocalDateTime.now());
        assignmentRepository.save(assignment);

        return ResponseEntity.ok(ApiResponse.success("Job rejected", assignment));
    }

    /** Get worker's earnings summary. */
    @GetMapping("/earnings")
    @PreAuthorize("hasRole('WORKER')")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getEarnings(
            @AuthenticationPrincipal User user) {
        Worker worker = workerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Worker", "userId", user.getId()));

        return ResponseEntity.ok(ApiResponse.success(Map.of(
            "today", worker.getEarningsToday() != null ? worker.getEarningsToday() : BigDecimal.ZERO,
            "week", worker.getEarningsWeek() != null ? worker.getEarningsWeek() : BigDecimal.ZERO,
            "month", worker.getEarningsMonth() != null ? worker.getEarningsMonth() : BigDecimal.ZERO,
            "total", worker.getEarningsTotal() != null ? worker.getEarningsTotal() : BigDecimal.ZERO,
            "completedTasks", worker.getCompletedTasks() != null ? worker.getCompletedTasks() : 0,
            "rating", worker.getRating() != null ? worker.getRating() : BigDecimal.ZERO,
            "performanceScore", worker.getPerformanceScore() != null ? worker.getPerformanceScore() : 0
        )));
    }

    /** Get worker profile by ID (public — only returns verified workers). */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Worker>> getWorkerProfile(@PathVariable Long id) {
        Worker worker = workerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Worker", "id", id));

        // Only return verified, active worker profiles publicly
        if (!Boolean.TRUE.equals(worker.getIsVerified()) ||
                worker.getVerificationStatus() != VerificationStatus.APPROVED) {
            return ResponseEntity.status(404)
                    .body(ApiResponse.error("Worker profile not available"));
        }

        return ResponseEntity.ok(ApiResponse.success(worker));
    }

    /** Get own worker profile (includes verification status for worker dashboard). */
    @GetMapping("/me")
    @PreAuthorize("hasRole('WORKER')")
    public ResponseEntity<ApiResponse<Worker>> getMyProfile(@AuthenticationPrincipal User user) {
        Worker worker = workerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Worker", "userId", user.getId()));
        return ResponseEntity.ok(ApiResponse.success(worker));
    }
}
