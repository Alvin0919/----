package com.waterball.academy.controller;

import com.waterball.academy.dto.ProgressUpdateRequest;
import com.waterball.academy.dto.ProgressUpdateResponse;
import com.waterball.academy.dto.SubmitResponse;
import com.waterball.academy.service.ProgressService;
import com.waterball.academy.util.TokenUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/lessons")
public class ProgressController {
    private final ProgressService progressService;

    public ProgressController(ProgressService progressService) {
        this.progressService = progressService;
    }

    @PostMapping("/{id}/progress")
    public ResponseEntity<ProgressUpdateResponse> updateProgress(
            @PathVariable Long id,
            @RequestHeader("Authorization") String authHeader,
            @RequestBody ProgressUpdateRequest request) {

        String token = TokenUtil.extractToken(authHeader);
        if (token == null) {
            return ResponseEntity.status(401).build();
        }

        Long userId = TokenUtil.parseUserId(token);
        if (userId == null) {
            return ResponseEntity.status(401).build();
        }

        ProgressUpdateResponse response = progressService.updateProgress(userId, id, request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/{id}/submit")
    public ResponseEntity<?> submitLesson(
            @PathVariable Long id,
            @RequestHeader("Authorization") String authHeader) {

        String token = TokenUtil.extractToken(authHeader);
        if (token == null) {
            return ResponseEntity.status(401).build();
        }

        Long userId = TokenUtil.parseUserId(token);
        if (userId == null) {
            return ResponseEntity.status(401).build();
        }

        try {
            SubmitResponse response = progressService.submitLesson(userId, id);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }
}
