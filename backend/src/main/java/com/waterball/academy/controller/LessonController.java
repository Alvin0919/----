package com.waterball.academy.controller;

import com.waterball.academy.domain.Lesson;
import com.waterball.academy.service.LessonService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/lessons")
public class LessonController {
    private final LessonService lessonService;

    public LessonController(LessonService lessonService) {
        this.lessonService = lessonService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<com.waterball.academy.dto.LessonDto> getLesson(@PathVariable Long id) {
        Lesson lesson = lessonService.getLessonById(id);
        com.waterball.academy.dto.LessonDto dto = new com.waterball.academy.dto.LessonDto(
                lesson.getId(),
                lesson.getTitle(),
                lesson.getContentType(),
                lesson.getContentUrl(),
                lesson.getIsTrial(),
                lesson.getOrderIndex(),
                lesson.getExpReward(),
                lesson.getVideoType() != null ? lesson.getVideoType().toString() : null);
        return ResponseEntity.ok(dto);
    }

    @PostMapping("/{id}/video")
    public ResponseEntity<com.waterball.academy.dto.LessonDto> uploadVideo(@PathVariable Long id,
            @RequestParam("file") org.springframework.web.multipart.MultipartFile file) {
        Lesson lesson = lessonService.uploadVideo(id, file);
        com.waterball.academy.dto.LessonDto dto = new com.waterball.academy.dto.LessonDto(
                lesson.getId(),
                lesson.getTitle(),
                lesson.getContentType(),
                lesson.getContentUrl(),
                lesson.getIsTrial(),
                lesson.getOrderIndex(),
                lesson.getExpReward(),
                lesson.getVideoType() != null ? lesson.getVideoType().toString() : null);
        return ResponseEntity.ok(dto);
    }
}
