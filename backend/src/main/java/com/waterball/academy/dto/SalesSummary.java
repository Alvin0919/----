package com.waterball.academy.dto;

import java.time.LocalDateTime;

public class SalesSummary {
    private Long courseId;
    private String courseTitle;
    private Long totalOrders;
    private Long paidOrders;
    private LocalDateTime periodStart;
    private LocalDateTime periodEnd;

    public SalesSummary() {
    }

    public SalesSummary(Long courseId, String courseTitle, Long totalOrders, Long paidOrders, 
                       LocalDateTime periodStart, LocalDateTime periodEnd) {
        this.courseId = courseId;
        this.courseTitle = courseTitle;
        this.totalOrders = totalOrders;
        this.paidOrders = paidOrders;
        this.periodStart = periodStart;
        this.periodEnd = periodEnd;
    }

    // Getters and Setters
    public Long getCourseId() {
        return courseId;
    }

    public void setCourseId(Long courseId) {
        this.courseId = courseId;
    }

    public String getCourseTitle() {
        return courseTitle;
    }

    public void setCourseTitle(String courseTitle) {
        this.courseTitle = courseTitle;
    }

    public Long getTotalOrders() {
        return totalOrders;
    }

    public void setTotalOrders(Long totalOrders) {
        this.totalOrders = totalOrders;
    }

    public Long getPaidOrders() {
        return paidOrders;
    }

    public void setPaidOrders(Long paidOrders) {
        this.paidOrders = paidOrders;
    }

    public LocalDateTime getPeriodStart() {
        return periodStart;
    }

    public void setPeriodStart(LocalDateTime periodStart) {
        this.periodStart = periodStart;
    }

    public LocalDateTime getPeriodEnd() {
        return periodEnd;
    }

    public void setPeriodEnd(LocalDateTime periodEnd) {
        this.periodEnd = periodEnd;
    }
}
