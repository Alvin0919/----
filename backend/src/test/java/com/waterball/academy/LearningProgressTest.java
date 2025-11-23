package com.waterball.academy;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.waterball.academy.domain.Course;
import com.waterball.academy.domain.Lesson;
import com.waterball.academy.domain.LessonProgress;
import com.waterball.academy.domain.User;
import com.waterball.academy.dto.ProgressUpdateRequest;
import com.waterball.academy.repository.CourseRepository;
import com.waterball.academy.repository.LessonProgressRepository;
import com.waterball.academy.repository.LessonRepository;
import com.waterball.academy.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
@SuppressWarnings("null")
public class LearningProgressTest {

        @Autowired
        private MockMvc mockMvc;

        @Autowired
        private UserRepository userRepository;

        @Autowired
        private CourseRepository courseRepository;

        @Autowired
        private LessonRepository lessonRepository;

        @Autowired
        private LessonProgressRepository progressRepository;

        @Autowired
        private ObjectMapper objectMapper;

        private User testUser;
        private Lesson testLesson;
        private String token;

        @BeforeEach
        void setup() {
                // Given a logged-in user "Bob"
                testUser = new User();
                testUser.setNickname("Bob");
                testUser.setEmail("bob@example.com");
                testUser.setPassword("password");
                testUser.setExp(0);
                testUser.setLevel(1);
                testUser = userRepository.save(testUser);
                token = "user-" + testUser.getId();

                // And a lesson exists
                Course course = new Course();
                course.setTitle("Test Course");
                course.setDescription("Desc");
                course.setPrice(1000);
                course.setImageUrl("img");
                course.setIsPublished(true);
                course = courseRepository.save(course);

                testLesson = new Lesson();
                testLesson.setTitle("Lesson 1");
                testLesson.setCourse(course);
                testLesson.setContentType("video");
                testLesson.setContentUrl("url");
                testLesson.setIsTrial(true);
                testLesson.setOrderIndex(1);
                testLesson.setExpReward(50);
                testLesson = lessonRepository.save(testLesson);
        }

        @Test
        void scenario_UserWatchesVideo_InProgress() throws Exception {
                // Scenario: User watches video (In Progress)
                // Given User "Bob" is watching "Lesson 1" (Duration: 100s)
                // When the frontend reports progress: current=50s, duration=100s
                ProgressUpdateRequest request = new ProgressUpdateRequest();
                request.setLastWatchSeconds(50);
                request.setLastProgressPercent(50);

                mockMvc.perform(post("/api/lessons/" + testLesson.getId() + "/progress")
                                .header("Authorization", "Bearer " + token)
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(request)))
                                .andExpect(status().isOk())
                                .andExpect(jsonPath("$.progressPercent").value(50))
                                .andExpect(jsonPath("$.isCompleted").value(false));

                // Then the backend should record progress as 50%
                LessonProgress progress = progressRepository
                                .findByUserIdAndLessonId(testUser.getId(), testLesson.getId())
                                .orElseThrow();
                assertEquals(50, progress.getLastProgressPercent());
                // And the lesson should NOT be marked as "Completed"
                assertFalse(progress.getIsCompleted());
        }

        @Test
        void scenario_UserFinishesVideo_Completion() throws Exception {
                // Scenario: User finishes video (Completion)
                // Given User "Bob" is watching "Lesson 1" (Duration: 100s)
                // When the frontend reports progress: current=100s, duration=100s
                ProgressUpdateRequest request = new ProgressUpdateRequest();
                request.setLastWatchSeconds(100);
                request.setLastProgressPercent(100);

                mockMvc.perform(post("/api/lessons/" + testLesson.getId() + "/progress")
                                .header("Authorization", "Bearer " + token)
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(request)))
                                .andExpect(status().isOk())
                                .andExpect(jsonPath("$.progressPercent").value(100))
                                .andExpect(jsonPath("$.isCompleted").value(true));

                // Then the backend should record progress as 100%
                LessonProgress progress = progressRepository
                                .findByUserIdAndLessonId(testUser.getId(), testLesson.getId())
                                .orElseThrow();
                assertEquals(100, progress.getLastProgressPercent());
                // And the lesson should be marked as "Completed"
                assertTrue(progress.getIsCompleted());
                assertNotNull(progress.getCompletedAt());
                // And the lesson should NOT be marked as "Submitted"
                assertFalse(progress.getIsSubmitted());
                // And Bob's XP should NOT increase yet
                User updatedUser = userRepository.findById(testUser.getId()).orElseThrow();
                assertEquals(0, updatedUser.getExp());
        }

        @Test
        void scenario_CompletionIdempotency() throws Exception {
                // Scenario: Completion Idempotency (Behavioral Clarification)

                // 1. First completion
                ProgressUpdateRequest request1 = new ProgressUpdateRequest();
                request1.setLastWatchSeconds(100);
                request1.setLastProgressPercent(100);

                mockMvc.perform(post("/api/lessons/" + testLesson.getId() + "/progress")
                                .header("Authorization", "Bearer " + token)
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(request1)))
                                .andExpect(status().isOk());

                LessonProgress progress1 = progressRepository
                                .findByUserIdAndLessonId(testUser.getId(), testLesson.getId())
                                .orElseThrow();
                LocalDateTime firstCompletedAt = progress1.getCompletedAt();
                assertNotNull(firstCompletedAt);

                // Wait a bit to ensure timestamp difference if it were to update
                Thread.sleep(100);

                // 2. Second completion report
                mockMvc.perform(post("/api/lessons/" + testLesson.getId() + "/progress")
                                .header("Authorization", "Bearer " + token)
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(request1)))
                                .andExpect(status().isOk());

                // Then completed_at should NOT change
                LessonProgress progress2 = progressRepository
                                .findByUserIdAndLessonId(testUser.getId(), testLesson.getId())
                                .orElseThrow();
                assertEquals(firstCompletedAt, progress2.getCompletedAt(),
                                "CompletedAt timestamp should not change on subsequent updates");
        }
}
