package com.waterball.academy.domain;

import jakarta.persistence.*;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "lesson_progress", uniqueConstraints = {
        @UniqueConstraint(columnNames = { "user_id", "lesson_id" })
})
public class LessonProgress {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "lesson_id", nullable = false)
    private Long lessonId;

    @Column(name = "last_watch_seconds")
    private Integer lastWatchSeconds = 0;

    @Column(name = "last_progress_percent")
    private Integer lastProgressPercent = 0;

    @Column(name = "is_completed")
    private Boolean isCompleted = false;

    @Column(name = "completed_at")
    private LocalDateTime completedAt;

    @Column(name = "is_submitted")
    private Boolean isSubmitted = false;

    @Column(name = "submitted_at")
    private LocalDateTime submittedAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public LessonProgress() {
    }

    public LessonProgress(Long id, Long userId, Long lessonId, Integer lastWatchSeconds,
            Integer lastProgressPercent, Boolean isCompleted, LocalDateTime completedAt,
            Boolean isSubmitted, LocalDateTime submittedAt, LocalDateTime updatedAt) {
        this.id = id;
        this.userId = userId;
        this.lessonId = lessonId;
        this.lastWatchSeconds = lastWatchSeconds;
        this.lastProgressPercent = lastProgressPercent;
        this.isCompleted = isCompleted;
        this.completedAt = completedAt;
        this.isSubmitted = isSubmitted;
        this.submittedAt = submittedAt;
        this.updatedAt = updatedAt;
    }

    public static LessonProgressBuilder builder() {
        return new LessonProgressBuilder();
    }

    public static class LessonProgressBuilder {
        private Long id;
        private Long userId;
        private Long lessonId;
        private Integer lastWatchSeconds = 0;
        private Integer lastProgressPercent = 0;
        private Boolean isCompleted = false;
        private LocalDateTime completedAt;
        private Boolean isSubmitted = false;
        private LocalDateTime submittedAt;

        public LessonProgressBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public LessonProgressBuilder userId(Long userId) {
            this.userId = userId;
            return this;
        }

        public LessonProgressBuilder lessonId(Long lessonId) {
            this.lessonId = lessonId;
            return this;
        }

        public LessonProgressBuilder lastWatchSeconds(Integer lastWatchSeconds) {
            this.lastWatchSeconds = lastWatchSeconds;
            return this;
        }

        public LessonProgressBuilder lastProgressPercent(Integer lastProgressPercent) {
            this.lastProgressPercent = lastProgressPercent;
            return this;
        }

        public LessonProgressBuilder isCompleted(Boolean isCompleted) {
            this.isCompleted = isCompleted;
            return this;
        }

        public LessonProgressBuilder completedAt(LocalDateTime completedAt) {
            this.completedAt = completedAt;
            return this;
        }

        public LessonProgressBuilder isSubmitted(Boolean isSubmitted) {
            this.isSubmitted = isSubmitted;
            return this;
        }

        public LessonProgressBuilder submittedAt(LocalDateTime submittedAt) {
            this.submittedAt = submittedAt;
            return this;
        }

        public LessonProgress build() {
            return new LessonProgress(id, userId, lessonId, lastWatchSeconds, lastProgressPercent,
                    isCompleted, completedAt, isSubmitted, submittedAt, null);
        }
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Long getLessonId() {
        return lessonId;
    }

    public void setLessonId(Long lessonId) {
        this.lessonId = lessonId;
    }

    public Integer getLastWatchSeconds() {
        return lastWatchSeconds;
    }

    public void setLastWatchSeconds(Integer lastWatchSeconds) {
        this.lastWatchSeconds = lastWatchSeconds;
    }

    public Integer getLastProgressPercent() {
        return lastProgressPercent;
    }

    public void setLastProgressPercent(Integer lastProgressPercent) {
        this.lastProgressPercent = lastProgressPercent;
    }

    public Boolean getIsCompleted() {
        return isCompleted;
    }

    public void setIsCompleted(Boolean completed) {
        isCompleted = completed;
    }

    public LocalDateTime getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(LocalDateTime completedAt) {
        this.completedAt = completedAt;
    }

    public Boolean getIsSubmitted() {
        return isSubmitted;
    }

    public void setIsSubmitted(Boolean submitted) {
        isSubmitted = submitted;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
