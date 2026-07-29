package com.worknear.service;

import com.worknear.entity.Task;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.HashMap;
import java.util.Map;

/**
 * Communicates with the Python FastAPI AI microservice
 * for task analysis, pricing, worker matching, and fraud detection.
 * Falls back to local heuristics if AI service is unavailable.
 */
@Slf4j
@Service
public class AIService {

    private final WebClient webClient;

    public AIService(@Value("${app.ai.service-url}") String aiServiceUrl) {
        this.webClient = WebClient.builder().baseUrl(aiServiceUrl).build();
    }

    /**
     * Send task to AI service for full analysis.
     * Returns a map with: suggestedPrice, category, difficulty, estimatedTime, confidence, fraudScore
     */
    @SuppressWarnings("unchecked")
    public Map<String, Object> analyzeTask(Task task) {
        try {
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("title", task.getTitle());
            requestBody.put("description", task.getDescription());
            requestBody.put("category", task.getCategory() != null ? task.getCategory().name() : "OTHER");
            requestBody.put("urgency", task.getUrgency() != null ? task.getUrgency().name() : "NORMAL");
            requestBody.put("latitude", task.getLatitude());
            requestBody.put("longitude", task.getLongitude());

            Map<String, Object> response = webClient.post()
                    .uri("/ai/analyze")
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(Map.class)
                    .block();

            log.info("AI analysis received for task: {}", task.getTitle());
            return response;

        } catch (Exception e) {
            log.warn("AI service unavailable, using fallback: {}", e.getMessage());
            return fallbackAnalysis(task);
        }
    }

    /**
     * Get worker recommendations from AI.
     */
    @SuppressWarnings("unchecked")
    public Map<String, Object> matchWorkers(Long taskId, double lat, double lng) {
        try {
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("taskId", taskId);
            requestBody.put("latitude", lat);
            requestBody.put("longitude", lng);

            return webClient.post()
                    .uri("/ai/match-workers")
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(Map.class)
                    .block();

        } catch (Exception e) {
            log.warn("Worker matching fallback: {}", e.getMessage());
            return Map.of("workers", java.util.List.of(), "message", "AI service unavailable");
        }
    }

    /**
     * Get ETA prediction for a worker reaching customer.
     */
    @SuppressWarnings("unchecked")
    public Map<String, Object> predictEta(double workerLat, double workerLng,
                                           double customerLat, double customerLng) {
        try {
            Map<String, Object> body = Map.of(
                "workerLat", workerLat, "workerLng", workerLng,
                "customerLat", customerLat, "customerLng", customerLng
            );

            return webClient.post()
                    .uri("/ai/predict-eta")
                    .bodyValue(body)
                    .retrieve()
                    .bodyToMono(Map.class)
                    .block();

        } catch (Exception e) {
            return Map.of("etaMinutes", 15, "confidence", 0.5);
        }
    }

    /**
     * Fallback heuristic analysis when AI service is down.
     */
    private Map<String, Object> fallbackAnalysis(Task task) {
        Map<String, Object> result = new HashMap<>();

        // Category-based pricing
        String category = task.getCategory() != null ? task.getCategory().name() : "OTHER";
        Map<String, int[]> priceRanges = Map.of(
            "GROCERY", new int[]{200, 400}, "MEDICINE", new int[]{150, 300},
            "CLEANING", new int[]{350, 700}, "COOKING", new int[]{300, 600},
            "HOSPITAL", new int[]{400, 800}, "BILLS", new int[]{100, 200},
            "ELDERLY", new int[]{300, 600}, "OTHER", new int[]{200, 500}
        );
        int[] range = priceRanges.getOrDefault(category, new int[]{200, 500});
        int suggested = (range[0] + range[1]) / 2;

        // Urgency multiplier
        if ("URGENT".equals(task.getUrgency() != null ? task.getUrgency().name() : "NORMAL")) {
            suggested = (int)(suggested * 1.3);
        }

        result.put("suggestedPrice", suggested);
        result.put("category", category);
        result.put("difficulty", suggested > 400 ? "Hard" : suggested > 250 ? "Medium" : "Easy");
        result.put("estimatedTime", suggested > 400 ? 120 : suggested > 250 ? 60 : 45);
        result.put("confidence", 0.7);
        result.put("fraudScore", 5);

        return result;
    }
}
