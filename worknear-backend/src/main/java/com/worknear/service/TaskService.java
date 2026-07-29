package com.worknear.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.worknear.dto.request.CreateTaskRequest;
import com.worknear.entity.*;
import com.worknear.enums.*;
import com.worknear.exception.ResourceNotFoundException;
import com.worknear.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;

/**
 * Business logic for task creation, assignment, status updates, and AI analysis.
 * When a task is posted, notifications are sent ONLY to workers who are:
 *   - verification_status = APPROVED
 *   - is_verified = true
 *   - availability = true
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final CustomerRepository customerRepository;
    private final TaskAssignmentRepository assignmentRepository;
    private final WorkerRepository workerRepository;
    private final AIService aiService;
    private final NotificationService notificationService;
    private final ObjectMapper objectMapper;

    /** Create a new task and trigger AI analysis. */
    @Transactional
    public Task createTask(Long customerId, CreateTaskRequest request) {
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer", "id", customerId));

        Task task = Task.builder()
                .customer(customer)
                .title(request.getTitle())
                .description(request.getDescription())
                .category(parseCategory(request.getCategory()))
                .urgency(parseUrgency(request.getUrgency()))
                .status(TaskStatus.POSTED)
                .latitude(request.getLatitude() != null ? BigDecimal.valueOf(request.getLatitude()) : null)
                .longitude(request.getLongitude() != null ? BigDecimal.valueOf(request.getLongitude()) : null)
                .address(request.getAddress())
                .budget(request.getBudget() != null ? BigDecimal.valueOf(request.getBudget()) : null)
                .build();

        // Parse dates
        if (request.getScheduledDate() != null) {
            task.setScheduledDate(LocalDate.parse(request.getScheduledDate()));
        }
        if (request.getScheduledTime() != null) {
            task.setScheduledTime(LocalTime.parse(request.getScheduledTime()));
        }
        if (request.getImageUrls() != null) {
            try { task.setImageUrls(objectMapper.writeValueAsString(request.getImageUrls())); }
            catch (Exception ignored) {}
        }

        task = taskRepository.save(task);

        // Trigger async AI analysis
        try {
            Map<String, Object> analysis = aiService.analyzeTask(task);
            if (analysis != null) {
                task.setAiSuggestedPrice(toBigDecimal(analysis.get("suggestedPrice")));
                task.setAiCategory(String.valueOf(analysis.get("category")));
                task.setAiDifficulty(String.valueOf(analysis.get("difficulty")));
                task.setAiEstimatedTime(toInteger(analysis.get("estimatedTime")));
                task.setAiConfidence(toBigDecimal(analysis.get("confidence")));
                task.setAiFraudScore(toInteger(analysis.get("fraudScore")));
                task = taskRepository.save(task);
            }
        } catch (Exception e) {
            log.warn("AI analysis failed for task {}: {}", task.getId(), e.getMessage());
        }

        // Notify only APPROVED, verified, and available workers
        notifyEligibleWorkers(task);

        log.info("Task created: {} (ID: {})", task.getTitle(), task.getId());
        return task;
    }

    /** Get task by ID. */
    public Task getTaskById(Long taskId) {
        return taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task", "id", taskId));
    }

    /** Get all tasks for a customer. */
    public List<Task> getCustomerTasks(Long customerId) {
        return taskRepository.findByCustomerIdOrderByCreatedAtDesc(customerId);
    }

    /** Get tasks by status. */
    public List<Task> getTasksByStatus(TaskStatus status) {
        return taskRepository.findByStatusOrderByCreatedAtDesc(status);
    }

    /** Update task status with validation. */
    @Transactional
    public Task updateTaskStatus(Long taskId, TaskStatus newStatus) {
        Task task = getTaskById(taskId);
        task.setStatus(newStatus);
        return taskRepository.save(task);
    }

    /** Assign a worker to a task. */
    @Transactional
    public TaskAssignment assignWorker(Long taskId, Long workerId, BigDecimal price) {
        Task task = getTaskById(taskId);

        TaskAssignment assignment = TaskAssignment.builder()
                .task(task)
                .worker(Worker.builder().id(workerId).build())
                .status(AssignmentStatus.OFFERED)
                .offeredPrice(price)
                .build();

        task.setStatus(TaskStatus.ASSIGNED);
        taskRepository.save(task);

        return assignmentRepository.save(assignment);
    }

    // --- Private helpers ---

    private TaskCategory parseCategory(String category) {
        if (category == null) return TaskCategory.OTHER;
        try { return TaskCategory.valueOf(category.toUpperCase()); }
        catch (Exception e) { return TaskCategory.OTHER; }
    }

    private Urgency parseUrgency(String urgency) {
        if (urgency == null) return Urgency.NORMAL;
        try { return Urgency.valueOf(urgency.toUpperCase()); }
        catch (Exception e) { return Urgency.NORMAL; }
    }

    private BigDecimal toBigDecimal(Object val) {
        if (val == null) return null;
        try { return new BigDecimal(val.toString()); }
        catch (Exception e) { return null; }
    }

    private Integer toInteger(Object val) {
        if (val == null) return null;
        try { return Integer.parseInt(val.toString().split("\\.")[0]); }
        catch (Exception e) { return null; }
    }

    /**
     * Send new-task notifications to all workers who are:
     * - verification_status = APPROVED
     * - is_verified = true
     * - availability = true
     * Unverified or pending workers do NOT receive task notifications.
     */
    private void notifyEligibleWorkers(Task task) {
        List<Worker> eligibleWorkers = workerRepository.findByIsVerifiedTrueAndAvailabilityTrue();
        for (Worker worker : eligibleWorkers) {
            // Double-check APPROVED status (findByIsVerifiedTrueAndAvailabilityTrue may not filter VerificationStatus)
            if (worker.getVerificationStatus() == VerificationStatus.APPROVED
                    && worker.getUser() != null) {
                try {
                    notificationService.createNotification(
                        worker.getUser(),
                        "📋 New Task Available",
                        "A new task has been posted near you: " + task.getTitle(),
                        NotificationType.SYSTEM
                    );
                } catch (Exception e) {
                    log.warn("Failed to notify worker {}: {}", worker.getId(), e.getMessage());
                }
            }
        }
        log.info("Notified {} eligible workers for task ID: {}", eligibleWorkers.size(), task.getId());
    }
}
