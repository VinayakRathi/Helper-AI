package com.worknear.repository;

import com.worknear.entity.Task;
import com.worknear.enums.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByCustomerIdOrderByCreatedAtDesc(Long customerId);
    List<Task> findByStatusOrderByCreatedAtDesc(TaskStatus status);
    List<Task> findByStatusInOrderByCreatedAtDesc(List<TaskStatus> statuses);
    long countByStatus(TaskStatus status);
    long countByCustomerId(Long customerId);
    long countByCustomerIdAndStatusNotIn(Long customerId, List<TaskStatus> statuses);
    long countByCustomerIdAndStatus(Long customerId, TaskStatus status);
}

