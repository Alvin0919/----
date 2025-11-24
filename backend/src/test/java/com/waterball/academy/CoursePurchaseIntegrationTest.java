package com.waterball.academy;

import com.waterball.academy.domain.Course;
import com.waterball.academy.domain.Order;
import com.waterball.academy.domain.User;
import com.waterball.academy.repository.CourseRepository;
import com.waterball.academy.repository.UserRepository;
import com.waterball.academy.service.CourseService;
import com.waterball.academy.service.OrderService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@Transactional
public class CoursePurchaseIntegrationTest {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private OrderService orderService;

    @Autowired
    private CourseService courseService;

    private User user;
    private Course course;

    @BeforeEach
    void setUp() {
        user = new User();
        user.setEmail("purchase-user@example.com");
        user.setPasswordHash("password");
        user.setNickname("buyer");
        user = userRepository.save(user);

        course = new Course();
        course.setTitle("Clean Architecture");
        course.setPrice(1500);
        course.setIsPublished(true);
        course = courseRepository.save(course);
    }

    @Test
    void payOrder_thenMyCoursesShouldContainCourse() {
        // Pre-condition: user has no purchased courses
        List<Course> beforePurchase = courseService.getPurchasedCourses(user.getId());
        assertTrue(beforePurchase.stream().noneMatch(c -> c.getId().equals(course.getId())));

        // Create and pay order
        Order order = orderService.createOrder(user.getId(), course.getId());
        orderService.payOrder(user.getId(), order.getId(), course.getId());

        // Expect purchased courses to include the new course
        List<Course> afterPurchase = courseService.getPurchasedCourses(user.getId());
        assertTrue(afterPurchase.stream().anyMatch(c -> c.getId().equals(course.getId())),
                "Purchased courses should contain the paid course.");
    }

    @Test
    void payOrder_withCourseIdAsOrderId_shouldNotGrantCourse() {
        // Prepare another course and create order for it
        Course otherCourse = new Course();
        otherCourse.setTitle("DDD Fundamentals");
        otherCourse.setPrice(1800);
        otherCourse.setIsPublished(true);
        otherCourse = courseRepository.save(otherCourse);

        // Create order for the other course (will likely get ID = 1)
        Order order = orderService.createOrder(user.getId(), otherCourse.getId());
        assertEquals(Order.OrderStatus.CREATED, order.getStatus());
        assertEquals(BigDecimal.valueOf(otherCourse.getPrice()), order.getAmount());

        // Misuse: call payOrder with courseId instead of orderId
        Long wrongOrderId = course.getId(); // courseId used as orderId by mistake
        assertThrows(RuntimeException.class, () -> orderService.payOrder(user.getId(), wrongOrderId, course.getId()),
                "Using courseId as orderId should not succeed.");

        // Ensure no course is granted
        List<Course> purchasedCourses = courseService.getPurchasedCourses(user.getId());
        assertTrue(purchasedCourses.isEmpty(), "No courses should be granted when payOrder is misused.");
    }
}
