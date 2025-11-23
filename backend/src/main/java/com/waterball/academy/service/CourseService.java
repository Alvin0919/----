package com.waterball.academy.service;

import com.waterball.academy.domain.Course;
import com.waterball.academy.dto.CourseDetailResponse;
import com.waterball.academy.repository.CourseRepository;
import com.waterball.academy.repository.UserCourseRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {
        private final CourseRepository courseRepository;
        private final UserCourseRepository userCourseRepository;
        private final com.waterball.academy.repository.LessonProgressRepository lessonProgressRepository;

        public CourseService(CourseRepository courseRepository,
                        UserCourseRepository userCourseRepository,
                        com.waterball.academy.repository.LessonProgressRepository lessonProgressRepository) {
                this.courseRepository = courseRepository;
                this.userCourseRepository = userCourseRepository;
                this.lessonProgressRepository = lessonProgressRepository;
        }

        public List<Course> getAllPublishedCourses() {
                return courseRepository.findByIsPublished(true);
        }

        @SuppressWarnings("null")
        public CourseDetailResponse getCourseDetail(Long courseId, Long userId) {
                Course course = courseRepository.findById(courseId)
                                .orElseThrow(() -> new RuntimeException("Course not found"));

                boolean hasPurchased = false;
                if (userId != null) {
                        hasPurchased = userCourseRepository.existsByUserIdAndCourseId(userId, courseId);
                }

                // Map chapters to DTOs
                List<com.waterball.academy.dto.ChapterDto> chapterDtos = course.getChapters().stream()
                                .map(chapter -> {
                                        List<com.waterball.academy.dto.LessonDto> lessonDtos = chapter.getLessons()
                                                        .stream()
                                                        .map(lesson -> new com.waterball.academy.dto.LessonDto(
                                                                        lesson.getId(),
                                                                        lesson.getTitle(),
                                                                        lesson.getContentType(),
                                                                        lesson.getContentUrl(),
                                                                        lesson.getIsTrial(),
                                                                        lesson.getOrderIndex(),
                                                                        lesson.getExpReward(),
                                                                        lesson.getVideoType() != null
                                                                                        ? lesson.getVideoType()
                                                                                                        .toString()
                                                                                        : null))
                                                        .toList();

                                        return new com.waterball.academy.dto.ChapterDto(
                                                        chapter.getId(),
                                                        chapter.getTitle(),
                                                        chapter.getDescription(),
                                                        chapter.getOrderIndex(),
                                                        lessonDtos);
                                })
                                .toList();

                // Map all lessons to DTOs for the flat list
                List<com.waterball.academy.dto.LessonDto> allLessonDtos = course.getLessons().stream()
                                .map(lesson -> new com.waterball.academy.dto.LessonDto(
                                                lesson.getId(),
                                                lesson.getTitle(),
                                                lesson.getContentType(),
                                                lesson.getContentUrl(),
                                                lesson.getIsTrial(),
                                                lesson.getOrderIndex(),
                                                lesson.getExpReward(),
                                                lesson.getVideoType() != null ? lesson.getVideoType().toString()
                                                                : null))
                                .toList();

                CourseDetailResponse response = new CourseDetailResponse();
                response.setId(course.getId());
                response.setTitle(course.getTitle());
                response.setDescription(course.getDescription());
                response.setPrice(course.getPrice());
                response.setImageUrl(course.getImageUrl());
                response.setLessons(allLessonDtos);
                response.setChapters(chapterDtos);
                response.setHasPurchased(hasPurchased);

                return response;
        }

        @SuppressWarnings("null")

        public Course getCourseById(Long courseId) {
                return courseRepository.findById(courseId)
                                .orElseThrow(() -> new RuntimeException("Course not found"));
        }

        @SuppressWarnings("null")
        public List<Course> getPurchasedCourses(Long userId) {
                List<Long> courseIds = userCourseRepository.findByUserId(userId).stream()
                                .map(uc -> uc.getCourseId())
                                .toList();
                return courseRepository.findAllById(courseIds);
        }

        @SuppressWarnings("null")
        public List<com.waterball.academy.dto.LessonProgressDto> getCourseProgress(Long courseId, Long userId) {
                // Ensure user has purchased the course
                if (!userCourseRepository.existsByUserIdAndCourseId(userId, courseId)) {
                        throw new RuntimeException("User has not purchased this course");
                }

                Course course = courseRepository.findById(courseId)
                                .orElseThrow(() -> new RuntimeException("Course not found"));

                // Get all lessons for the course
                List<com.waterball.academy.domain.Lesson> lessons = course.getLessons();

                // Get all progress records for the user
                List<com.waterball.academy.domain.LessonProgress> progressList = lessonProgressRepository
                                .findByUserId(userId);

                // Map to DTOs
                return lessons.stream().map(lesson -> {
                        com.waterball.academy.domain.LessonProgress progress = progressList.stream()
                                        .filter(p -> p.getLessonId().equals(lesson.getId()))
                                        .findFirst()
                                        .orElse(null);

                        if (progress == null) {
                                return new com.waterball.academy.dto.LessonProgressDto(
                                                lesson.getId(), 0, 0, false, false);
                        }

                        return new com.waterball.academy.dto.LessonProgressDto(
                                        lesson.getId(),
                                        progress.getLastProgressPercent(),
                                        progress.getLastWatchSeconds(),
                                        progress.getIsCompleted(),
                                        progress.getIsSubmitted());
                }).toList();
        }
}
