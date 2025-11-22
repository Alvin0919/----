package com.waterball.academy.service;

import com.waterball.academy.domain.Lesson;
import com.waterball.academy.repository.LessonRepository;

// Wait, I removed Lombok from pom.xml exclusions, but I didn't remove the dependency.
// But I removed @Data from entities. I should avoid Lombok here too to be safe.
import org.springframework.stereotype.Service;

@Service
public class LessonService {
    private final LessonRepository lessonRepository;

    public LessonService(LessonRepository lessonRepository) {
        this.lessonRepository = lessonRepository;
    }

    @SuppressWarnings("null")
    public Lesson getLessonById(Long id) {
        return lessonRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson not found"));
    }
}
