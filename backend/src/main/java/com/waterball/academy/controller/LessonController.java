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
                lesson.getExpReward());
        return ResponseEntity.ok(dto);
    }
}
