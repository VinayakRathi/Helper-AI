package com.worknear.repository;

import com.worknear.entity.Payment;
import com.worknear.enums.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    List<Payment> findByCustomerIdOrderByCreatedAtDesc(Long customerId);
    List<Payment> findByWorkerIdOrderByCreatedAtDesc(Long workerId);
    Optional<Payment> findByRazorpayOrderId(String razorpayOrderId);
    Optional<Payment> findByTaskId(Long taskId);
    long countByStatus(PaymentStatus status);
}
