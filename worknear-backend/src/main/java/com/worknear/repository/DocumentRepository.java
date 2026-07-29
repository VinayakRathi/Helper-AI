package com.worknear.repository;

import com.worknear.entity.Document;
import com.worknear.enums.DocumentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DocumentRepository extends JpaRepository<Document, Long> {
    List<Document> findByWorkerId(Long workerId);
    List<Document> findByStatus(DocumentStatus status);
}
