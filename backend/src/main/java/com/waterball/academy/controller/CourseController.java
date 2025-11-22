package com.waterball.academy.controller;

import com.waterball.academy.domain.Course;
import com.waterball.academy.dto.CourseDetailResponse;
import com.waterball.academy.dto.LessonProgressDto;
import com.waterball.academy.service.CourseService;
import com.waterball.academy.util.TokenUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @GetMapping
    public ResponseEntity<List<com.waterball.academy.dto.CourseDto>> getAllCourses() {
        List<Course> courses = courseService.getAllPublishedCourses();
        List<com.waterball.academy.dto.CourseDto> dtos = courses.stream()
                .map(course -> new com.waterball.academy.dto.CourseDto(
                        course.getId(),
                        course.getTitle(),
                        course.getDescription(),
                        course.getPrice(),
                        course.getImageUrl(),
                        course.getIsPublished()))
                .toList();
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CourseDetailResponse> getCourseDetail(
            @PathVariable Long id,
            @RequestHeader(value = "Authorization", required = false) String authHeader) {

        Long userId = null;
        if (authHeader != null) {
            String token = TokenUtil.extractToken(authHeader);
            if (token != null) {
                userId = TokenUtil.parseUserId(token);
            }
        }
        return ResponseEntity.ok(courseService.getCourseDetail(id, userId));
    }

    @GetMapping("/{id}/progress")
    public ResponseEntity<List<LessonProgressDto>> getCourseProgress(
            @PathVariable Long id,
            @RequestHeader(value = "Authorization", required = false) String authHeader) {

        String token = TokenUtil.extractToken(authHeader);
        if (token == null) {
            return ResponseEntity.status(401).build();
        }

        Long userId = TokenUtil.parseUserId(token);
        try {
            return ResponseEntity.ok(courseService.getCourseProgress(id, userId));
        } catch (RuntimeException e) {
            // If user hasn't purchased, return 403
            if (e.getMessage().contains("User has not purchased")) {
                return ResponseEntity.status(403).build();
            }
            throw e;
        }
    }

    @GetMapping("/my-courses")
    public ResponseEntity<List<com.waterball.academy.dto.CourseDto>> getMyCourses(
            @RequestHeader("Authorization") String authHeader) {

        String token = TokenUtil.extractToken(authHeader);
        if (token == null) {
            return ResponseEntity.status(401).build();
        }

        Long userId = TokenUtil.parseUserId(token);
        if (userId == null) {
            return ResponseEntity.status(401).build();
        }

        List<Course> courses = courseService.getPurchasedCourses(userId);
        List<com.waterball.academy.dto.CourseDto> dtos = courses.stream()
                .map(course -> new com.waterball.academy.dto.CourseDto(
                        course.getId(),
                        course.getTitle(),
                        course.getDescription(),
                        course.getPrice(),
                        course.getImageUrl(),
                        course.getIsPublished()))
                .toList();
        return ResponseEntity.ok(dtos);
    }
}
