package com.waterball.academy;

import com.waterball.academy.domain.Course;
import com.waterball.academy.domain.Order;
import com.waterball.academy.domain.User;
import com.waterball.academy.repository.CourseRepository;
import com.waterball.academy.repository.OrderRepository;
import com.waterball.academy.repository.UserCourseRepository;
import com.waterball.academy.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import static org.hamcrest.Matchers.hasSize;
import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
@SuppressWarnings("null")
public class SalesTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserCourseRepository userCourseRepository;

    private User testUser;
    private Course testCourse;
    private String token;

    @BeforeEach
    void setup() {
        testUser = new User();
        testUser.setNickname("Alice");
        testUser.setEmail("alice@example.com");
        testUser.setPassword("password");
        testUser = userRepository.save(testUser);
        token = "user-" + testUser.getId();

        testCourse = new Course();
        testCourse.setTitle("Spring Boot Mastery");
        testCourse.setPrice(1200);
        testCourse.setIsPublished(true);
        testCourse = courseRepository.save(testCourse);
    }

    @Test
    void scenario_UserPurchasesCourse() throws Exception {
        // Scenario: User purchases a course (Fake Payment)
        // Given a logged-in user "Alice"
        // And "Spring Boot Mastery" costs $1200

        // When Alice clicks "Buy Now"
        mockMvc.perform(post("/api/orders/" + testCourse.getId() + "/pay")
                .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));

        // Then a new Order should be created with status "PAID"
        Order order = orderRepository.findByUserId(testUser.getId()).get(0);
        assertEquals(Order.OrderStatus.PAID, order.getStatus());
        // And the Order amount should be 1200
        assertEquals(0, BigDecimal.valueOf(1200).compareTo(order.getAmount()));

        // And "Spring Boot Mastery" should be added to Alice's "My Courses" list
        assertTrue(userCourseRepository.existsByUserIdAndCourseId(testUser.getId(), testCourse.getId()));
    }

    @Test
    void scenario_AdminQueriesSalesSummary() throws Exception {
        // Scenario: Admin queries sales summary
        // Given the following orders exist for "Spring Boot Mastery" today:
        // UserA | PAID
        // UserB | PAID
        // UserC | CREATED (Unpaid) - Note: Service currently only creates PAID, so we
        // manually insert CREATED for test

        createOrder(testUser.getId(), testCourse.getId(), Order.OrderStatus.PAID);
        createOrder(testUser.getId(), testCourse.getId(), Order.OrderStatus.PAID); // Simulating another user
        createOrder(testUser.getId(), testCourse.getId(), Order.OrderStatus.CREATED);

        LocalDateTime now = LocalDateTime.now();
        String from = now.minusDays(1).toString();
        String to = now.plusDays(1).toString();

        // When Admin queries the Sales Summary for today
        mockMvc.perform(get("/api/admin/sales-summary")
                .param("from", from)
                .param("to", to))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].courseTitle").value("Spring Boot Mastery"))
                .andExpect(jsonPath("$[0].totalOrders").value(3))
                .andExpect(jsonPath("$[0].paidOrders").value(2));
    }

    private void createOrder(Long userId, Long courseId, Order.OrderStatus status) {
        Order order = new Order();
        order.setUserId(userId);
        order.setCourseId(courseId);
        order.setAmount(BigDecimal.valueOf(1200));
        order.setStatus(status);
        order.setCreatedAt(LocalDateTime.now());
        if (status == Order.OrderStatus.PAID) {
            order.setPaidAt(LocalDateTime.now());
        }
        orderRepository.save(order);
    }
}
