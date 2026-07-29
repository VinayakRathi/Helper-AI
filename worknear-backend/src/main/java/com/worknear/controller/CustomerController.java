package com.worknear.controller;

import com.worknear.dto.request.UpdateProfileRequest;
import com.worknear.dto.response.ApiResponse;
import com.worknear.entity.Customer;
import com.worknear.entity.User;
import com.worknear.exception.ResourceNotFoundException;
import com.worknear.repository.CustomerRepository;
import com.worknear.repository.TaskRepository;
import com.worknear.repository.UserRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

/**
 * Customer profile and dashboard endpoints.
 * All endpoints require CUSTOMER role.
 */
@RestController
@RequestMapping("/api/customers")
@RequiredArgsConstructor
public class CustomerController {

    private final CustomerRepository customerRepository;
    private final UserRepository userRepository;
    private final TaskRepository taskRepository;

    /** Get own profile. */
    @GetMapping("/me")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<ApiResponse<Customer>> getMyProfile(@AuthenticationPrincipal User user) {
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer", "userId", user.getId()));
        return ResponseEntity.ok(ApiResponse.success(customer));
    }

    /** Dashboard stats. */
    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDashboardStats(@AuthenticationPrincipal User user) {
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer", "userId", user.getId()));

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalTasks", taskRepository.countByCustomerId(customer.getId()));
        stats.put("activeTasks", taskRepository.countByCustomerIdAndStatusNotIn(customer.getId(),
                java.util.List.of(
                    com.worknear.enums.TaskStatus.COMPLETED,
                    com.worknear.enums.TaskStatus.CANCELLED)));
        stats.put("completedTasks", taskRepository.countByCustomerIdAndStatus(
                customer.getId(), com.worknear.enums.TaskStatus.COMPLETED));
        return ResponseEntity.ok(ApiResponse.success(stats));
    }

    /**
     * Update customer profile (name, phone, address, location).
     * Email is NOT updatable here — requires separate verified flow.
     */
    @PutMapping("/me")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updateProfile(
            @Valid @RequestBody UpdateProfileRequest request,
            @AuthenticationPrincipal User user) {

        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer", "userId", user.getId()));

        // Update User fields
        user.setFullName(request.getFullName().trim());
        if (request.getPhone() != null && !request.getPhone().isBlank()) {
            // Check uniqueness if phone is changing
            if (!user.getPhone().equals(request.getPhone().trim())) {
                if (userRepository.existsByPhone(request.getPhone().trim())) {
                    throw new IllegalArgumentException("Phone number is already in use");
                }
                user.setPhone(request.getPhone().trim());
            }
        }
        userRepository.save(user);

        // Update Customer fields
        if (request.getAddress() != null) customer.setAddress(request.getAddress());
        if (request.getLatitude() != null) customer.setLatitude(BigDecimal.valueOf(request.getLatitude()));
        if (request.getLongitude() != null) customer.setLongitude(BigDecimal.valueOf(request.getLongitude()));
        customerRepository.save(customer);

        return ResponseEntity.ok(ApiResponse.success("Profile updated successfully", Map.of(
            "fullName", user.getFullName(),
            "phone", user.getPhone(),
            "email", user.getEmail()
        )));
    }

    /**
     * Soft-delete customer account.
     * Sets isActive=false — all data is preserved for audit purposes.
     */
    @DeleteMapping("/me")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<ApiResponse<String>> deleteAccount(@AuthenticationPrincipal User user) {
        user.setIsActive(false);
        userRepository.save(user);
        return ResponseEntity.ok(ApiResponse.success("Account deactivated. Contact support to restore.", null));
    }
}
