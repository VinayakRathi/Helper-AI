package com.worknear.repository;

import com.worknear.entity.Worker;
import com.worknear.enums.VerificationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface WorkerRepository extends JpaRepository<Worker, Long> {
    Optional<Worker> findByUserId(Long userId);
    List<Worker> findByIsVerifiedTrueAndAvailabilityTrue();
    List<Worker> findByVerificationStatus(VerificationStatus status);
    long countByIsVerifiedTrue();
    long countByVerificationStatus(VerificationStatus status);

    /** Find verified, available workers within a bounding box (approximate nearby). */
    @Query("SELECT w FROM Worker w WHERE w.isVerified = true AND w.availability = true " +
           "AND w.latitude BETWEEN :minLat AND :maxLat " +
           "AND w.longitude BETWEEN :minLng AND :maxLng")
    List<Worker> findNearbyWorkers(
        @Param("minLat") BigDecimal minLat, @Param("maxLat") BigDecimal maxLat,
        @Param("minLng") BigDecimal minLng, @Param("maxLng") BigDecimal maxLng);
}
