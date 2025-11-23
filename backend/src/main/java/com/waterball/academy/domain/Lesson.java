package com.waterball.academy.domain;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "lessons")
public class Lesson {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id")
    private Course course;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "chapter_id")
    private Chapter chapter;

    @Column(nullable = false)
    private String title;

    private String contentType = "video";

    @Column(columnDefinition = "TEXT")
    private String contentUrl;

    private Boolean isTrial = false;

    private Integer orderIndex = 0;

    private Integer expReward = 100;

    @Enumerated(EnumType.STRING)
    private VideoType videoType = VideoType.YOUTUBE;

    private String videoPath;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public Lesson() {
    }

    public Lesson(Long id, Course course, String title, String contentType, String contentUrl, Boolean isTrial,
            Integer orderIndex, Integer expReward, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.course = course;
        this.title = title;
        this.contentType = contentType;
        this.contentUrl = contentUrl;
        this.isTrial = isTrial;
        this.orderIndex = orderIndex;
        this.expReward = expReward;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public static LessonBuilder builder() {
        return new LessonBuilder();
    }

    public static class LessonBuilder {
        private Long id;
        private Course course;
        private String title;
        private String contentType = "video";
        private String contentUrl;
        private Boolean isTrial = false;
        private Integer orderIndex = 0;
        private Integer expReward = 100;

        public LessonBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public LessonBuilder course(Course course) {
            this.course = course;
            return this;
        }

        public LessonBuilder title(String title) {
            this.title = title;
            return this;
        }

        public LessonBuilder contentType(String contentType) {
            this.contentType = contentType;
            return this;
        }

        public LessonBuilder contentUrl(String contentUrl) {
            this.contentUrl = contentUrl;
            return this;
        }

        public LessonBuilder isTrial(Boolean isTrial) {
            this.isTrial = isTrial;
            return this;
        }

        public LessonBuilder orderIndex(Integer orderIndex) {
            this.orderIndex = orderIndex;
            return this;
        }

        public LessonBuilder expReward(Integer expReward) {
            this.expReward = expReward;
            return this;
        }

        public Lesson build() {
            return new Lesson(id, course, title, contentType, contentUrl, isTrial, orderIndex, expReward, null, null);
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Course getCourse() {
        return course;
    }

    public void setCourse(Course course) {
        this.course = course;
    }

    public Chapter getChapter() {
        return chapter;
    }

    public void setChapter(Chapter chapter) {
        this.chapter = chapter;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getContentType() {
        return contentType;
    }

    public void setContentType(String contentType) {
        this.contentType = contentType;
    }

    public String getContentUrl() {
        return contentUrl;
    }

    public void setContentUrl(String contentUrl) {
        this.contentUrl = contentUrl;
    }

    public Boolean getIsTrial() {
        return isTrial;
    }

    public void setIsTrial(Boolean trial) {
        isTrial = trial;
    }

    public Integer getOrderIndex() {
        return orderIndex;
    }

    public void setOrderIndex(Integer orderIndex) {
        this.orderIndex = orderIndex;
    }

    public Integer getExpReward() {
        return expReward;
    }

    public void setExpReward(Integer expReward) {
        this.expReward = expReward;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public VideoType getVideoType() {
        return videoType;
    }

    public void setVideoType(VideoType videoType) {
        this.videoType = videoType;
    }

    public String getVideoPath() {
        return videoPath;
    }

    public void setVideoPath(String videoPath) {
        this.videoPath = videoPath;
    }
}
