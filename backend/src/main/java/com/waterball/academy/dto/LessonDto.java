package com.waterball.academy.dto;

public class LessonDto {
    private Long id;
    private String title;
    private String contentType;
    private String contentUrl;
    private Boolean isTrial;
    private Integer orderIndex;
    private Integer expReward;
    private String videoType;

    public LessonDto() {
    }

    public LessonDto(Long id, String title, String contentType, String contentUrl, Boolean isTrial, Integer orderIndex,
            Integer expReward, String videoType) {
        this.id = id;
        this.title = title;
        this.contentType = contentType;
        this.contentUrl = contentUrl;
        this.isTrial = isTrial;
        this.orderIndex = orderIndex;
        this.expReward = expReward;
        this.videoType = videoType;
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

    public String getVideoType() {
        return videoType;
    }

    public void setVideoType(String videoType) {
        this.videoType = videoType;
    }
}
