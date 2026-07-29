package com.worknear.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

/**
 * Handles all Cloudinary upload and delete operations.
 * Uses constructor injection (preferred over @Autowired field injection).
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class CloudinaryService {

    private final Cloudinary cloudinary;

    /**
     * Upload a file to Cloudinary under the "worknear" folder.
     *
     * @param file the multipart file from the HTTP request
     * @return the secure HTTPS URL of the uploaded asset
     * @throws IOException if the upload fails or the file cannot be read
     */
    public String uploadFile(MultipartFile file) throws IOException {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("File must not be null or empty");
        }

        log.info("Uploading file '{}' ({} bytes) to Cloudinary", file.getOriginalFilename(), file.getSize());

        @SuppressWarnings("unchecked")
        Map<String, Object> uploadResult = (Map<String, Object>) cloudinary.uploader().upload(
                file.getBytes(),
                ObjectUtils.asMap(
                        "folder",          "worknear",
                        "resource_type",   "auto",       // handles images, PDFs, videos
                        "use_filename",    true,
                        "unique_filename", true
                )
        );

        String secureUrl = (String) uploadResult.get("secure_url");
        log.info("Upload successful. Secure URL: {}", secureUrl);
        return secureUrl;
    }

    /**
     * Delete an asset from Cloudinary by its public ID.
     *
     * @param publicId the Cloudinary public_id of the asset to delete
     * @throws IOException if the deletion request fails
     */
    public void deleteFile(String publicId) throws IOException {
        if (publicId == null || publicId.isBlank()) {
            throw new IllegalArgumentException("publicId must not be blank");
        }
        log.info("Deleting Cloudinary asset: {}", publicId);
        cloudinary.uploader().destroy(publicId, ObjectUtils.emptyMap());
        log.info("Deleted Cloudinary asset: {}", publicId);
    }
}
