package com.waterball.academy.dto;

public class LessonProgressDto {
    private Long lessonId;
    private Integer progressPercent;
    private Integer lastSeconds;
    private Boolean isCompleted;
    private Boolean isSubmitted;

    public LessonProgressDto() {
    }

    public LessonProgressDto(Long lessonId, Integer progressPercent, Integer lastSeconds, Boolean isCompleted,
            Boolean isSubmitted) {
        this.lessonId = lessonId;
        this.progressPercent = progressPercent;
        this.lastSeconds = lastSeconds;
        this.isCompleted = isCompleted;
        this.isSubmitted = isSubmitted;
    }

    public Long getLessonId() {
        return lessonId;
    }

    public void setLessonId(Long lessonId) {
        this.lessonId = lessonId;
    }

    public Integer getProgressPercent() {
        return progressPercent;
    }

    public void setProgressPercent(Integer progressPercent) {
        this.progressPercent = progressPercent;
    }

    public Integer getLastSeconds() {
        return lastSeconds;
    }

    public void setLastSeconds(Integer lastSeconds) {
        this.lastSeconds = lastSeconds;
    }

    public Boolean getIsCompleted() {
        return isCompleted;
    }

    public void setIsCompleted(Boolean isCompleted) {
        this.isCompleted = isCompleted;
    }

    public Boolean getIsSubmitted() {
        return isSubmitted;
    }

    public void setIsSubmitted(Boolean isSubmitted) {
        this.isSubmitted = isSubmitted;
    }
}
