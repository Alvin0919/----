package com.waterball.academy;

import com.waterball.academy.domain.Course;
import com.waterball.academy.domain.Lesson;
import com.waterball.academy.domain.LessonProgress;
import com.waterball.academy.domain.User;
import com.waterball.academy.repository.CourseRepository;
import com.waterball.academy.repository.LessonProgressRepository;
import com.waterball.academy.repository.LessonRepository;
import com.waterball.academy.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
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
public class GamificationTest {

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

    private User testUser;
    private Lesson testLesson;
    private String token;

    @BeforeEach
    void setup() {
        testUser = new User();
        testUser.setNickname("Bob");
        testUser.setEmail("bob@example.com");
        testUser.setPassword("password");
        testUser.setExp(0);
        testUser.setLevel(1);
        testUser = userRepository.save(testUser);
        token = "user-" + testUser.getId();

        Course course = new Course();
        course.setTitle("Test Course");
        course.setPrice(1000);
        course.setIsPublished(true);
        course = courseRepository.save(course);

        testLesson = new Lesson();
        testLesson.setTitle("Lesson 1");
        testLesson.setCourse(course);
        testLesson.setExpReward(50);
        testLesson = lessonRepository.save(testLesson);
    }

    @Test
    void scenario_UserClaimsXP_Success() throws Exception {
        // Given User "Bob" has "Completed" "Lesson 1"
        LessonProgress progress = new LessonProgress();
        progress.setUserId(testUser.getId());
        progress.setLessonId(testLesson.getId());
        progress.setIsCompleted(true);
        progress.setCompletedAt(LocalDateTime.now());
        progress.setIsSubmitted(false);
        progressRepository.save(progress);

        // When Bob clicks the "Claim XP" (Submit) button
        mockMvc.perform(post("/api/lessons/" + testLesson.getId() + "/submit")
                .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.expGained").value(50))
                .andExpect(jsonPath("$.totalExp").value(50));

        // Then Bob's total XP should increase by 50
        User updatedUser = userRepository.findById(testUser.getId()).orElseThrow();
        assertEquals(50, updatedUser.getExp());

        // And "Lesson 1" should be marked as "Submitted"
        LessonProgress updatedProgress = progressRepository
                .findByUserIdAndLessonId(testUser.getId(), testLesson.getId()).orElseThrow();
        assertTrue(updatedProgress.getIsSubmitted());
    }

    @Test
    void scenario_UserClaimsXP_Incomplete() throws Exception {
        // Given User "Bob" has progress 90% on "Lesson 1"
        LessonProgress progress = new LessonProgress();
        progress.setUserId(testUser.getId());
        progress.setLessonId(testLesson.getId());
        progress.setLastProgressPercent(90);
        progress.setIsCompleted(false);
        progressRepository.save(progress);

        // When Bob tries to call the Submit API
        mockMvc.perform(post("/api/lessons/" + testLesson.getId() + "/submit")
                .header("Authorization", "Bearer " + token))
                .andExpect(status().isBadRequest()); // Assuming RuntimeException maps to 400 or 500, Controller handles
                                                     // it

        // Then Bob's XP should NOT change
        User updatedUser = userRepository.findById(testUser.getId()).orElseThrow();
        assertEquals(0, updatedUser.getExp());
    }

    @Test
    void scenario_UserClaimsXP_Twice() throws Exception {
        // Given User "Bob" has already "Submitted" "Lesson 1"
        LessonProgress progress = new LessonProgress();
        progress.setUserId(testUser.getId());
        progress.setLessonId(testLesson.getId());
        progress.setIsCompleted(true);
        progress.setIsSubmitted(true);
        progress.setSubmittedAt(LocalDateTime.now());
        progressRepository.save(progress);

        // When Bob clicks "Claim XP" again
        mockMvc.perform(post("/api/lessons/" + testLesson.getId() + "/submit")
                .header("Authorization", "Bearer " + token))
                .andExpect(status().isBadRequest()); // Or success with no-op, depending on implementation. Current impl
                                                     // throws exception.

        // Then Bob's XP should NOT increase again (still 0 as per setup, or whatever it
        // was)
        User updatedUser = userRepository.findById(testUser.getId()).orElseThrow();
        assertEquals(0, updatedUser.getExp());
    }
}
