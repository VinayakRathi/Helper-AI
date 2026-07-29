package com.worknear.repository;

import com.worknear.entity.TaskAssignment;
import com.worknear.enums.AssignmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface TaskAssignmentRepository extends JpaRepository<TaskAssignment, Long> {
    List<TaskAssignment> findByWorkerIdOrderByCreatedAtDesc(Long workerId);
    List<TaskAssignment> findByWorkerIdAndStatusIn(Long workerId, List<AssignmentStatus> statuses);
    Optional<TaskAssignment> findByTaskIdAndWorkerId(Long taskId, Long workerId);
    Optional<TaskAssignment> findByTaskIdAndStatus(Long taskId, AssignmentStatus status);
    List<TaskAssignment> findByTaskId(Long taskId);
}
