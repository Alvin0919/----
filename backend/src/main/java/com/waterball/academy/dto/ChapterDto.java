package com.waterball.academy.dto;

import java.util.List;

public class ChapterDto {
    private Long id;
    private String title;
    private String description;
    private Integer orderIndex;
    private List<LessonDto> lessons;

    public ChapterDto() {
    }

    public ChapterDto(Long id, String title, String description, Integer orderIndex, List<LessonDto> lessons) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.orderIndex = orderIndex;
        this.lessons = lessons;
    }

    // Getters and setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Integer getOrderIndex() {
        return orderIndex;
    }

    public void setOrderIndex(Integer orderIndex) {
        this.orderIndex = orderIndex;
    }

    public List<LessonDto> getLessons() {
        return lessons;
    }

    public void setLessons(List<LessonDto> lessons) {
        this.lessons = lessons;
    }
}
