package com.worknear.controller;

import com.worknear.dto.response.ApiResponse;
import com.worknear.service.FileStorageService;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Arrays;
import java.util.List;
import java.util.Map;

/**
 * Secure file upload and retrieval controller.
 *
 * Security rules enforced:
 * - Only authenticated users can upload
 * - Allowed MIME types: images (JPEG, PNG, WEBP) and PDF only
 * - Max file size enforced by Spring (spring.servlet.multipart.max-file-size=10MB)
 * - File names are sanitized by FileStorageService (UUID rename, no path traversal)
 */
@RestController
@RequestMapping("/api/files")
@RequiredArgsConstructor
public class FileController {

    private final FileStorageService fileStorageService;

    /** Allowed content types for uploaded documents and photos. */
    private static final List<String> ALLOWED_CONTENT_TYPES = Arrays.asList(
        "image/jpeg", "image/png", "image/webp", "application/pdf"
    );

    private static final long MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB

    /**
     * Upload a file. Only authenticated users are permitted.
     * Validates MIME type and size before delegating to storage service.
     */
    @PostMapping("/upload")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<Map<String, String>>> uploadFile(
            @RequestParam("file") MultipartFile file) {

        // Validate file is present
        if (file.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("File is empty. Please select a valid file."));
        }

        // Validate file size
        if (file.getSize() > MAX_FILE_SIZE_BYTES) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("File size exceeds 10MB limit. Current size: "
                            + (file.getSize() / (1024 * 1024)) + "MB"));
        }

        // Validate content type
        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_CONTENT_TYPES.contains(contentType.toLowerCase())) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Invalid file type. Allowed types: JPEG, PNG, WEBP, PDF"));
        }

        String fileName = fileStorageService.storeFile(file);
        String fileUrl = "/api/files/" + fileName;

        return ResponseEntity.ok(ApiResponse.success("File uploaded successfully",
                Map.of("fileUrl", fileUrl, "fileName", fileName)));
    }

    /**
     * Download/serve a file by name.
     * File names are UUID-based (set by FileStorageService), preventing path traversal.
     */
    @GetMapping("/{fileName:.+}")
    public ResponseEntity<Resource> downloadFile(@PathVariable String fileName) {
        // Reject any path traversal attempts
        if (fileName.contains("..") || fileName.contains("/") || fileName.contains("\\")) {
            return ResponseEntity.badRequest().build();
        }

        Resource resource = fileStorageService.loadFileAsResource(fileName);
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + resource.getFilename() + "\"")
                .header("X-Content-Type-Options", "nosniff")
                .body(resource);
    }
}
