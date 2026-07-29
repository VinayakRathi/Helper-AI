package com.worknear.controller;

import com.worknear.dto.request.CreateTaskRequest;
import com.worknear.dto.response.ApiResponse;
import com.worknear.entity.*;
import com.worknear.enums.TaskStatus;
import com.worknear.repository.CustomerRepository;
import com.worknear.service.TaskService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import com.worknear.enums.TaskCategory;
import com.worknear.enums.Urgency;
import com.worknear.service.AIService;
import java.math.BigDecimal;
import java.util.Map;

/**
 * Task management REST controller.
 */
@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
public class TaskController {

    private final TaskService taskService;
    private final CustomerRepository customerRepository;
    private final AIService aiService;

    /** Analyze task with AI (standalone endpoint). */
    @PostMapping("/analyze")
    public ResponseEntity<ApiResponse<Map<String, Object>>> analyzeTask(
            @RequestBody CreateTaskRequest request) {
        TaskCategory cat = TaskCategory.OTHER;
        if (request.getCategory() != null) {
            try { cat = TaskCategory.valueOf(request.getCategory().toUpperCase()); } catch (Exception ignored) {}
        }
        Urgency urg = Urgency.NORMAL;
        if (request.getUrgency() != null) {
            try { urg = Urgency.valueOf(request.getUrgency().toUpperCase()); } catch (Exception ignored) {}
        }

        Task dummyTask = Task.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .category(cat)
                .urgency(urg)
                .latitude(request.getLatitude() != null ? BigDecimal.valueOf(request.getLatitude()) : null)
                .longitude(request.getLongitude() != null ? BigDecimal.valueOf(request.getLongitude()) : null)
                .build();

        Map<String, Object> analysis = aiService.analyzeTask(dummyTask);
        return ResponseEntity.ok(ApiResponse.success(analysis));
    }

    /** Create a new task (customer only). */
    @PostMapping
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<ApiResponse<Task>> createTask(
            @AuthenticationPrincipal User user,
            @Valid @RequestBody CreateTaskRequest request) {
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new IllegalArgumentException("Customer profile not found"));
        Task task = taskService.createTask(customer.getId(), request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Task created", task));
    }

    /** Get task by ID. */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Task>> getTask(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(taskService.getTaskById(id)));
    }

    /** Get current customer's tasks. */
    @GetMapping("/my-tasks")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<ApiResponse<List<Task>>> getMyTasks(@AuthenticationPrincipal User user) {
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new IllegalArgumentException("Customer profile not found"));
        return ResponseEntity.ok(ApiResponse.success(taskService.getCustomerTasks(customer.getId())));
    }

    /** Get posted tasks (for workers to browse). */
    @GetMapping("/available")
    @PreAuthorize("hasRole('WORKER')")
    public ResponseEntity<ApiResponse<List<Task>>> getAvailableTasks() {
        return ResponseEntity.ok(ApiResponse.success(taskService.getTasksByStatus(TaskStatus.POSTED)));
    }

    /** Update task status. */
    @PutMapping("/{id}/status")
    public ResponseEntity<ApiResponse<Task>> updateStatus(
            @PathVariable Long id, @RequestParam String status) {
        TaskStatus newStatus = TaskStatus.valueOf(status.toUpperCase());
        return ResponseEntity.ok(ApiResponse.success(taskService.updateTaskStatus(id, newStatus)));
    }
}
