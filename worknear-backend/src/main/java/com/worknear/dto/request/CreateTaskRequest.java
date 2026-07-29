package com.worknear.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.util.List;

/**
 * Task creation request DTO with full validation.
 */
@Data
public class CreateTaskRequest {

    @NotBlank(message = "Task title is required")
    @Size(min = 5, max = 200, message = "Title must be 5-200 characters")
    private String title;

    @Size(max = 2000, message = "Description must not exceed 2000 characters")
    private String description;

    private String category;
    private String urgency;

    @DecimalMin(value = "-90.0", message = "Latitude must be between -90 and 90")
    @DecimalMax(value = "90.0", message = "Latitude must be between -90 and 90")
    private Double latitude;

    @DecimalMin(value = "-180.0", message = "Longitude must be between -180 and 180")
    @DecimalMax(value = "180.0", message = "Longitude must be between -180 and 180")
    private Double longitude;

    @Size(max = 500, message = "Address must not exceed 500 characters")
    private String address;

    private String scheduledDate;
    private String scheduledTime;

    @DecimalMin(value = "0.0", inclusive = false, message = "Budget must be a positive value")
    @DecimalMax(value = "100000.0", message = "Budget cannot exceed ₹1,00,000")
    private Double budget;

    @Size(max = 5, message = "Maximum 5 images allowed")
    private List<String> imageUrls;
}
