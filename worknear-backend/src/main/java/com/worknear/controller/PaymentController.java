package com.worknear.controller;

import com.worknear.dto.response.ApiResponse;
import com.worknear.entity.Customer;
import com.worknear.entity.Payment;
import com.worknear.entity.Task;
import com.worknear.entity.User;
import com.worknear.enums.PaymentMethod;
import com.worknear.enums.Role;
import com.worknear.enums.TaskStatus;
import com.worknear.exception.ResourceNotFoundException;
import com.worknear.repository.CustomerRepository;
import com.worknear.repository.PaymentRepository;
import com.worknear.repository.TaskRepository;
import com.worknear.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST controller for payment processing.
 *
 * Payment release flow:
 *   1. Worker marks task as COMPLETED (via TaskController)
 *   2. Customer calls POST /api/payments/confirm-completion/{taskId}
 *   3. System creates Razorpay order → customer pays → POST /api/payments/verify
 *   4. On verification: task=COMPLETED, worker wallet credited, invoice data returned
 */
@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;
    private final CustomerRepository customerRepository;
    private final TaskRepository taskRepository;
    private final PaymentRepository paymentRepository;

    /**
     * Customer confirms task is complete — triggers payment order creation.
     * Guard: task must be in IN_PROGRESS or COMPLETED (worker-side) status,
     * and the requesting customer must own the task.
     */
    @PostMapping("/confirm-completion/{taskId}")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<ApiResponse<Map<String, Object>>> confirmCompletion(
            @PathVariable Long taskId,
            @RequestBody Map<String, Object> req,
            @AuthenticationPrincipal User user) {

        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task", "id", taskId));

        // Verify the customer owns this task
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer", "userId", user.getId()));
        if (!task.getCustomer().getId().equals(customer.getId())) {
            return ResponseEntity.status(403)
                    .body(ApiResponse.error("You do not own this task"));
        }

        // Task must be in a completable state
        if (task.getStatus() != TaskStatus.IN_PROGRESS && task.getStatus() != TaskStatus.ARRIVED) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Task is not ready for completion. Current status: " + task.getStatus()));
        }

        PaymentMethod method = PaymentMethod.UPI;
        if (req.containsKey("method")) {
            try { method = PaymentMethod.valueOf(req.get("method").toString().toUpperCase()); }
            catch (Exception ignored) {}
        }

        Map<String, Object> orderData = paymentService.createOrder(taskId, method, user);
        return ResponseEntity.ok(ApiResponse.success("Payment order created. Complete payment to release funds.", orderData));
    }

    /** Create a payment order (admin or direct use). */
    @PostMapping("/create-order")
    @PreAuthorize("hasAnyRole('CUSTOMER', 'ADMIN')")
    public ResponseEntity<ApiResponse<Map<String, Object>>> createOrder(
            @RequestBody Map<String, Object> req,
            @AuthenticationPrincipal User user) {

        if (!req.containsKey("taskId")) {
            return ResponseEntity.badRequest().body(ApiResponse.error("taskId is required"));
        }
        Long taskId = Long.parseLong(req.get("taskId").toString());
        PaymentMethod method = PaymentMethod.UPI;
        if (req.containsKey("method")) {
            try { method = PaymentMethod.valueOf(req.get("method").toString().toUpperCase()); }
            catch (Exception ignored) {}
        }
        Map<String, Object> orderData = paymentService.createOrder(taskId, method, user);
        return ResponseEntity.ok(ApiResponse.success("Order created", orderData));
    }

    /**
     * Verify Razorpay payment signature.
     * On success: task marked COMPLETED, worker wallet credited, invoice data returned.
     */
    @PostMapping("/verify")
    @PreAuthorize("hasAnyRole('CUSTOMER', 'ADMIN')")
    public ResponseEntity<ApiResponse<Map<String, Object>>> verifyPayment(
            @RequestBody Map<String, String> req) {

        String orderId = req.get("razorpay_order_id");
        String paymentId = req.get("razorpay_payment_id");
        String signature = req.get("razorpay_signature");

        if (orderId == null || paymentId == null || signature == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("razorpay_order_id, razorpay_payment_id, and razorpay_signature are all required"));
        }

        Payment payment = paymentService.verifyPayment(orderId, paymentId, signature);

        // Return invoice summary
        Map<String, Object> invoice = Map.of(
            "transactionId", payment.getTransactionId(),
            "taskTitle", payment.getTask() != null ? payment.getTask().getTitle() : "",
            "amount", payment.getAmount(),
            "platformFee", payment.getPlatformFee(),
            "gst", payment.getGst(),
            "totalAmount", payment.getTotalAmount(),
            "paymentMethod", payment.getMethod().name(),
            "paymentDate", payment.getPaymentDate() != null ? payment.getPaymentDate().toString() : "",
            "status", payment.getStatus().name()
        );

        return ResponseEntity.ok(ApiResponse.success("Payment verified. Task completed.", invoice));
    }

    /** Get payment history (role-filtered). */
    @GetMapping("/history")
    @PreAuthorize("hasAnyRole('CUSTOMER', 'WORKER', 'ADMIN')")
    public ResponseEntity<ApiResponse<List<Payment>>> getHistory(@AuthenticationPrincipal User user) {
        if (user.getRole() == Role.CUSTOMER) {
            Customer customer = customerRepository.findByUserId(user.getId()).orElse(null);
            if (customer != null) {
                return ResponseEntity.ok(ApiResponse.success(
                        paymentService.getHistoryForCustomer(customer.getId())));
            }
        }
        // Admin gets all; worker history not implemented yet (returns empty)
        if (user.getRole() == Role.ADMIN) {
            return ResponseEntity.ok(ApiResponse.success(paymentRepository.findAll()));
        }
        return ResponseEntity.ok(ApiResponse.success(List.of()));
    }
}
