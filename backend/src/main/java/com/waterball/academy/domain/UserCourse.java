package com.waterball.academy.domain;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "user_courses", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"user_id", "course_id"})
})
public class UserCourse {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "course_id", nullable = false)
    private Long courseId;

    @CreationTimestamp
    @Column(name = "purchase_at")
    private LocalDateTime purchaseAt;

    @Column(name = "expired_at")
    private LocalDateTime expiredAt;

    public UserCourse() {
    }

    public UserCourse(Long id, Long userId, Long courseId, LocalDateTime purchaseAt, LocalDateTime expiredAt) {
        this.id = id;
        this.userId = userId;
        this.courseId = courseId;
        this.purchaseAt = purchaseAt;
        this.expiredAt = expiredAt;
    }

    public static UserCourseBuilder builder() {
        return new UserCourseBuilder();
    }

    public static class UserCourseBuilder {
        private Long id;
        private Long userId;
        private Long courseId;
        private LocalDateTime purchaseAt;
        private LocalDateTime expiredAt;

        public UserCourseBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public UserCourseBuilder userId(Long userId) {
            this.userId = userId;
            return this;
        }

        public UserCourseBuilder courseId(Long courseId) {
            this.courseId = courseId;
            return this;
        }

        public UserCourseBuilder purchaseAt(LocalDateTime purchaseAt) {
            this.purchaseAt = purchaseAt;
            return this;
        }

        public UserCourseBuilder expiredAt(LocalDateTime expiredAt) {
            this.expiredAt = expiredAt;
            return this;
        }

        public UserCourse build() {
            return new UserCourse(id, userId, courseId, purchaseAt, expiredAt);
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

    public Long getCourseId() {
        return courseId;
    }

    public void setCourseId(Long courseId) {
        this.courseId = courseId;
    }

    public LocalDateTime getPurchaseAt() {
        return purchaseAt;
    }

    public void setPurchaseAt(LocalDateTime purchaseAt) {
        this.purchaseAt = purchaseAt;
    }

    public LocalDateTime getExpiredAt() {
        return expiredAt;
    }

    public void setExpiredAt(LocalDateTime expiredAt) {
        this.expiredAt = expiredAt;
    }
}
