package com.waterball.academy.service;

import com.waterball.academy.domain.Lesson;
import com.waterball.academy.repository.LessonRepository;

// Wait, I removed Lombok from pom.xml exclusions, but I didn't remove the dependency.
// But I removed @Data from entities. I should avoid Lombok here too to be safe.
import org.springframework.stereotype.Service;

@Service
public class LessonService {
    private final LessonRepository lessonRepository;

    private final FileStorageService fileStorageService;

    public LessonService(LessonRepository lessonRepository, FileStorageService fileStorageService) {
        this.lessonRepository = lessonRepository;
        this.fileStorageService = fileStorageService;
    }

    @SuppressWarnings("null")
    public Lesson getLessonById(Long id) {
        return lessonRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson not found"));
    }

    @SuppressWarnings("null")
    public Lesson uploadVideo(Long id, org.springframework.web.multipart.MultipartFile file) {
        Lesson lesson = getLessonById(id);
        String fileName = fileStorageService.storeFile(file);

        lesson.setVideoType(com.waterball.academy.domain.VideoType.LOCAL);
        lesson.setVideoPath(fileName);
        lesson.setContentUrl("/api/videos/" + fileName); // Update content URL to point to local video

        return lessonRepository.save(lesson);
    }
}
