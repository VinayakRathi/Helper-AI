package com.worknear.service;

import com.worknear.exception.ResourceNotFoundException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.*;
import java.util.UUID;

/**
 * Handles file uploads — stores files on disk and returns relative paths/resources.
 */
@Slf4j
@Service
public class FileStorageService {

    private final Path uploadDir;

    public FileStorageService(@Value("${app.file.upload-dir:./uploads}") String uploadPath) {
        this.uploadDir = Paths.get(uploadPath).toAbsolutePath().normalize();
        try {
            Files.createDirectories(this.uploadDir);
        } catch (IOException e) {
            throw new RuntimeException("Could not create upload directory", e);
        }
    }

    /** Overload for storing in default "general" subdirectory. */
    public String storeFile(MultipartFile file) {
        return storeFile(file, "general");
    }

    /**
     * Store a file and return the stored file name or relative path.
     */
    public String storeFile(MultipartFile file, String subDir) {
        try {
            String originalName = file.getOriginalFilename();
            String ext = "";
            if (originalName != null && originalName.contains(".")) {
                ext = originalName.substring(originalName.lastIndexOf('.'));
            }

            String fileName = UUID.randomUUID() + ext;
            Path targetDir = uploadDir.resolve(subDir);
            Files.createDirectories(targetDir);
            Path targetPath = targetDir.resolve(fileName);

            Files.copy(file.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);

            String relativePath = subDir + "/" + fileName;
            log.info("File stored: {}", relativePath);
            return relativePath;

        } catch (IOException e) {
            throw new RuntimeException("Failed to store file: " + e.getMessage(), e);
        }
    }

    /**
     * Load a file as a Spring Resource for download/streaming.
     */
    public Resource loadFileAsResource(String fileName) {
        try {
            Path filePath = this.uploadDir.resolve(fileName).normalize();
            Resource resource = new UrlResource(filePath.toUri());
            if (resource.exists() || resource.isReadable()) {
                return resource;
            } else {
                throw new ResourceNotFoundException("File", "fileName", fileName);
            }
        } catch (MalformedURLException e) {
            throw new ResourceNotFoundException("File", "fileName", fileName);
        }
    }

    /**
     * Delete a file by its URL path.
     */
    public void deleteFile(String fileUrl) {
        try {
            if (fileUrl != null) {
                String cleanPath = fileUrl.startsWith("/uploads/") ? fileUrl.substring("/uploads/".length()) : fileUrl;
                Path filePath = uploadDir.resolve(cleanPath);
                Files.deleteIfExists(filePath);
            }
        } catch (IOException e) {
            log.warn("Failed to delete file: {}", fileUrl);
        }
    }
}
