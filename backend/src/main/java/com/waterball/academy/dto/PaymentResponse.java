package com.waterball.academy.dto;

public class PaymentResponse {
    private Boolean success;
    private String message;
    private Long courseId;

    public PaymentResponse() {
    }

    public PaymentResponse(Boolean success, String message, Long courseId) {
        this.success = success;
        this.message = message;
        this.courseId = courseId;
    }

    public Boolean getSuccess() {
        return success;
    }

    public void setSuccess(Boolean success) {
        this.success = success;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Long getCourseId() {
        return courseId;
    }

    public void setCourseId(Long courseId) {
        this.courseId = courseId;
    }
}
