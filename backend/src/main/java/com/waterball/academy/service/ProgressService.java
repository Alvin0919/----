package com.waterball.academy.service;

import com.waterball.academy.domain.Lesson;
import com.waterball.academy.domain.LessonProgress;
import com.waterball.academy.domain.User;
import com.waterball.academy.dto.ProgressUpdateRequest;
import com.waterball.academy.dto.ProgressUpdateResponse;
import com.waterball.academy.dto.SubmitResponse;
import com.waterball.academy.repository.LessonProgressRepository;
import com.waterball.academy.repository.LessonRepository;
import com.waterball.academy.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
public class ProgressService {
    private final LessonProgressRepository progressRepository;
    private final LessonRepository lessonRepository;
    private final UserRepository userRepository;
    private final LevelService levelService;

    public ProgressService(LessonProgressRepository progressRepository,
            LessonRepository lessonRepository,
            UserRepository userRepository,
            LevelService levelService) {
        this.progressRepository = progressRepository;
        this.lessonRepository = lessonRepository;
        this.userRepository = userRepository;
        this.levelService = levelService;
    }

    @Transactional
    @SuppressWarnings("null")
    public ProgressUpdateResponse updateProgress(Long userId, Long lessonId, ProgressUpdateRequest request) {
        // Find or create progress record
        LessonProgress progress = progressRepository.findByUserIdAndLessonId(userId, lessonId)
                .orElse(new LessonProgress());

        if (progress.getId() == null) {
            progress.setUserId(userId);
            progress.setLessonId(lessonId);
        }

        // Use the progress percent from request
        int progressPercent = request.getLastProgressPercent() != null ? request.getLastProgressPercent() : 0;
        int lastSeconds = request.getLastWatchSeconds() != null ? request.getLastWatchSeconds() : 0;

        progress.setLastWatchSeconds(lastSeconds);
        progress.setLastProgressPercent(progressPercent);

        // Mark as completed if >= 100%
        if (progressPercent >= 100 && !progress.getIsCompleted()) {
            progress.setIsCompleted(true);
            progress.setCompletedAt(LocalDateTime.now());
        }

        progressRepository.save(progress);

        return new ProgressUpdateResponse(true, progressPercent, progress.getIsCompleted());
    }

    @Transactional
    @SuppressWarnings("null")
    public SubmitResponse submitLesson(Long userId, Long lessonId) {
        // Get progress
        LessonProgress progress = progressRepository.findByUserIdAndLessonId(userId, lessonId)
                .orElseThrow(() -> new RuntimeException("Progress not found"));

        // Check if completed
        if (!progress.getIsCompleted()) {
            throw new RuntimeException("Lesson not completed yet");
        }

        // Check if already submitted
        if (progress.getIsSubmitted()) {
            throw new RuntimeException("XP already claimed");
        }

        // Get lesson for XP reward
        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new RuntimeException("Lesson not found"));

        // Get user
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Calculate old level
        int oldLevel = user.getLevel();
        int oldExp = user.getExp();

        // Add XP
        int newExp = oldExp + lesson.getExpReward();
        int newLevel = levelService.calculateLevel(newExp);
        boolean leveledUp = newLevel > oldLevel;

        user.setExp(newExp);
        user.setLevel(newLevel);

        // Update Weekly XP
        int currentWeeklyExp = user.getWeeklyExp() != null ? user.getWeeklyExp() : 0;
        user.setWeeklyExp(currentWeeklyExp + lesson.getExpReward());

        userRepository.save(user);

        // Mark as submitted
        progress.setIsSubmitted(true);
        progress.setSubmittedAt(LocalDateTime.now());
        progressRepository.save(progress);

        return new SubmitResponse(true, lesson.getExpReward(), newExp, newLevel, leveledUp);
    }
}
