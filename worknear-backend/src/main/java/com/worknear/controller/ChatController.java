package com.worknear.controller;

import com.worknear.dto.response.ApiResponse;
import com.worknear.entity.*;
import com.worknear.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Chat REST controller.
 */
@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatController {

    private final ChatMessageRepository chatRepo;

    /** Get chat messages between two users. */
    @GetMapping("/{otherUserId}")
    public ResponseEntity<ApiResponse<List<ChatMessage>>> getMessages(
            @AuthenticationPrincipal User user, @PathVariable Long otherUserId) {
        return ResponseEntity.ok(ApiResponse.success(
            chatRepo.findConversation(user.getId(), otherUserId)));
    }

    /** Send a chat message. */
    @PostMapping("/send")
    public ResponseEntity<ApiResponse<ChatMessage>> sendMessage(
            @AuthenticationPrincipal User user,
            @RequestBody Map<String, Object> body) {
        ChatMessage msg = ChatMessage.builder()
                .sender(user)
                .receiver(User.builder().id(Long.valueOf(body.get("receiverId").toString())).build())
                .message(body.get("message").toString())
                .messageType(body.getOrDefault("type", "TEXT").toString())
                .build();

        if (body.containsKey("taskId")) {
            msg.setTask(Task.builder().id(Long.valueOf(body.get("taskId").toString())).build());
        }

        msg = chatRepo.save(msg);
        return ResponseEntity.ok(ApiResponse.success("Message sent", msg));
    }
}
