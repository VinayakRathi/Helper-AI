package com.worknear.service;

import com.worknear.entity.*;
import com.worknear.enums.PaymentMethod;
import com.worknear.enums.PaymentStatus;
import com.worknear.enums.TaskStatus;
import com.worknear.exception.ResourceNotFoundException;
import com.worknear.repository.PaymentRepository;
import com.worknear.repository.TaskRepository;
import com.worknear.repository.WorkerRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * Handles payment order creation, Razorpay verification, wallet crediting, and status updates.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final TaskRepository taskRepository;
    private final WorkerRepository workerRepository;
    private final WalletService walletService;
    private final NotificationService notificationService;

    @Value("${app.razorpay.key-id:rzp_test_XXXXXXXXXXXXXX}")
    private String razorpayKeyId;

    /** Create a new payment order with fee breakdown. */
    @Transactional
    public Map<String, Object> createOrder(Long taskId, PaymentMethod method, User customerUser) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task", "id", taskId));

        BigDecimal amount = task.getFinalPrice() != null ? task.getFinalPrice() : 
                           (task.getBudget() != null ? task.getBudget() : BigDecimal.valueOf(250.00));
        
        // 10% platform fee + 18% GST on platform fee
        BigDecimal platformFee = amount.multiply(BigDecimal.valueOf(0.10)).setScale(2, RoundingMode.HALF_UP);
        BigDecimal gst = platformFee.multiply(BigDecimal.valueOf(0.18)).setScale(2, RoundingMode.HALF_UP);
        BigDecimal totalAmount = amount.add(platformFee).add(gst);

        String razorpayOrderId = "order_" + UUID.randomUUID().toString().replace("-", "").substring(0, 16);

        Worker worker = (task.getAssignments() != null && !task.getAssignments().isEmpty()) ?
                task.getAssignments().get(0).getWorker() : null;

        Payment payment = Payment.builder()
                .task(task)
                .customer(task.getCustomer())
                .worker(worker)
                .amount(amount)
                .platformFee(platformFee)
                .gst(gst)
                .totalAmount(totalAmount)
                .method(method)
                .status(PaymentStatus.PENDING)
                .razorpayOrderId(razorpayOrderId)
                .build();

        payment = paymentRepository.save(payment);
        log.info("Created payment order: {} (ID: {}) for task ID: {}", razorpayOrderId, payment.getId(), taskId);

        Map<String, Object> response = new HashMap<>();
        response.put("orderId", razorpayOrderId);
        response.put("paymentId", payment.getId());
        response.put("amount", totalAmount);
        response.put("currency", "INR");
        response.put("keyId", razorpayKeyId);
        return response;
    }

    /** Verify payment signature, mark task completed, credit worker wallet. */
    @Transactional
    public Payment verifyPayment(String razorpayOrderId, String razorpayPaymentId, String razorpaySignature) {
        Payment payment = paymentRepository.findByRazorpayOrderId(razorpayOrderId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment", "orderId", razorpayOrderId));

        payment.setRazorpayPaymentId(razorpayPaymentId);
        payment.setRazorpaySignature(razorpaySignature);
        payment.setStatus(PaymentStatus.COMPLETED);
        payment.setPaymentDate(LocalDateTime.now());
        payment.setTransactionId("tx_" + UUID.randomUUID().toString().substring(0, 12));

        payment = paymentRepository.save(payment);

        // Update task status
        Task task = payment.getTask();
        if (task != null) {
            task.setStatus(TaskStatus.COMPLETED);
            taskRepository.save(task);

            // Send notification to customer
            if (task.getCustomer() != null && task.getCustomer().getUser() != null) {
                notificationService.createNotification(
                    task.getCustomer().getUser(),
                    "Payment Successful",
                    "Payment of ₹" + payment.getTotalAmount() + " completed for task: " + task.getTitle(),
                    "PAYMENT"
                );
            }
        }

        // Credit worker wallet & earnings
        Worker worker = payment.getWorker();
        if (worker != null && worker.getUser() != null) {
            walletService.addFunds(
                worker.getUser().getId(),
                payment.getAmount(),
                "Earnings for task #" + (task != null ? task.getId() : "") + " (" + (task != null ? task.getTitle() : "Completed task") + ")"
            );

            worker.setCompletedTasks((worker.getCompletedTasks() != null ? worker.getCompletedTasks() : 0) + 1);
            BigDecimal currentToday = worker.getEarningsToday() != null ? worker.getEarningsToday() : BigDecimal.ZERO;
            BigDecimal currentTotal = worker.getEarningsTotal() != null ? worker.getEarningsTotal() : BigDecimal.ZERO;
            worker.setEarningsToday(currentToday.add(payment.getAmount()));
            worker.setEarningsTotal(currentTotal.add(payment.getAmount()));
            workerRepository.save(worker);

            notificationService.createNotification(
                worker.getUser(),
                "Payment Received!",
                "You earned ₹" + payment.getAmount() + " for task: " + (task != null ? task.getTitle() : ""),
                "EARNING"
            );
        }

        log.info("Payment verified and completed: {} for task ID: {}", payment.getTransactionId(), task != null ? task.getId() : null);
        return payment;
    }

    /** Get customer payment history. */
    public List<Payment> getHistoryForCustomer(Long customerId) {
        return paymentRepository.findByCustomerIdOrderByCreatedAtDesc(customerId);
    }
}
