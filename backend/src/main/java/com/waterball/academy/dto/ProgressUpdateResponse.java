package com.waterball.academy.dto;

public class ProgressUpdateResponse {
    private Boolean success;
    private Integer progressPercent;
    private Boolean isCompleted;

    public ProgressUpdateResponse() {
    }

    public ProgressUpdateResponse(Boolean success, Integer progressPercent, Boolean isCompleted) {
        this.success = success;
        this.progressPercent = progressPercent;
        this.isCompleted = isCompleted;
    }

    public Boolean getSuccess() {
        return success;
    }

    public void setSuccess(Boolean success) {
        this.success = success;
    }

    public Integer getProgressPercent() {
        return progressPercent;
    }

    public void setProgressPercent(Integer progressPercent) {
        this.progressPercent = progressPercent;
    }

    public Boolean getIsCompleted() {
        return isCompleted;
    }

    public void setIsCompleted(Boolean completed) {
        isCompleted = completed;
    }
}
