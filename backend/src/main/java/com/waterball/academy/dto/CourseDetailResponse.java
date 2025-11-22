package com.waterball.academy.dto;

import com.waterball.academy.dto.LessonDto;

import java.util.List;

public class CourseDetailResponse {
    private Long id;
    private String title;
    private String description;
    private Integer price;
    private String imageUrl;
    private List<LessonDto> lessons;
    private List<ChapterDto> chapters;
    private Boolean hasPurchased;

    public CourseDetailResponse() {
    }

    public CourseDetailResponse(Long id, String title, String description, Integer price, String imageUrl,
            List<LessonDto> lessons, List<ChapterDto> chapters, Boolean hasPurchased) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.price = price;
        this.imageUrl = imageUrl;
        this.lessons = lessons;
        this.chapters = chapters;
        this.hasPurchased = hasPurchased;
    }

    // Getters and Setters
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

    public Integer getPrice() {
        return price;
    }

    public void setPrice(Integer price) {
        this.price = price;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public List<LessonDto> getLessons() {
        return lessons;
    }

    public void setLessons(List<LessonDto> lessons) {
        this.lessons = lessons;
    }

    public List<ChapterDto> getChapters() {
        return chapters;
    }

    public void setChapters(List<ChapterDto> chapters) {
        this.chapters = chapters;
    }

    public Boolean getHasPurchased() {
        return hasPurchased;
    }

    public void setHasPurchased(Boolean hasPurchased) {
        this.hasPurchased = hasPurchased;
    }
}
