package com.waterball.academy.service;

import com.waterball.academy.domain.Course;
import com.waterball.academy.domain.Order;
import com.waterball.academy.domain.UserCourse;
import com.waterball.academy.repository.CourseRepository;
import com.waterball.academy.repository.OrderRepository;
import com.waterball.academy.repository.UserCourseRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Service
public class OrderService {
    private final UserCourseRepository userCourseRepository;
    private final CourseRepository courseRepository;
    private final OrderRepository orderRepository;

    public OrderService(UserCourseRepository userCourseRepository,
            CourseRepository courseRepository,
            OrderRepository orderRepository) {
        this.userCourseRepository = userCourseRepository;
        this.courseRepository = courseRepository;
        this.orderRepository = orderRepository;
    }

    @Transactional
    public Order createOrder(Long userId, Long courseId) {
        // Check if course exists
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        // Check if already purchased
        if (userCourseRepository.existsByUserIdAndCourseId(userId, courseId)) {
            throw new RuntimeException("Course already purchased");
        }

        // Check if there's already a pending order for this course
        java.util.Optional<Order> existingOrder = orderRepository
                .findFirstByUserIdAndCourseIdAndStatusOrderByCreatedAtDesc(
                        userId, courseId, Order.OrderStatus.CREATED);

        if (existingOrder.isPresent()) {
            return existingOrder.get();
        }

        // Create new order
        Order order = new Order();
        order.setUserId(userId);
        order.setCourseId(courseId);
        order.setAmount(BigDecimal.valueOf(course.getPrice()));
        order.setStatus(Order.OrderStatus.CREATED);

        // Save first to get the ID
        order = orderRepository.save(order);

        // Generate order number with format: yyyyMMddHHmmss + orderId
        String orderNumber = generateOrderNumber(order.getId());
        order.setOrderNumber(orderNumber);

        return orderRepository.save(order);
    }

    @Transactional
    public void payOrder(Long userId, Long orderId) {
        payOrder(userId, orderId, null);
    }

    @Transactional
    public void payOrder(Long userId, Long orderId, Long expectedCourseId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (!order.getUserId().equals(userId)) {
            throw new RuntimeException("Order does not belong to user");
        }

        if (expectedCourseId != null && !order.getCourseId().equals(expectedCourseId)) {
            throw new RuntimeException("Order does not match the specified course");
        }

        if (order.getStatus() == Order.OrderStatus.PAID) {
            if (!userCourseRepository.existsByUserIdAndCourseId(userId, order.getCourseId())) {
                createUserCourse(userId, order.getCourseId());
            }
            return; // Already paid
        }

        // Update order status
        order.setStatus(Order.OrderStatus.PAID);
        order.setPaidAt(LocalDateTime.now());
        orderRepository.save(order);

        // Grant access
        if (!userCourseRepository.existsByUserIdAndCourseId(userId, order.getCourseId())) {
            createUserCourse(userId, order.getCourseId());
        }
    }

    // Deprecated: Kept for backward compatibility if needed, but we should switch
    // to createOrder -> payOrder
    @Transactional
    public void purchaseCourse(Long userId, Long courseId) {
        Order order = createOrder(userId, courseId);
        payOrder(userId, order.getId(), courseId);
    }

    public boolean hasPurchased(Long userId, Long courseId) {
        return userCourseRepository.existsByUserIdAndCourseId(userId, courseId);
    }

    public java.util.List<Order> getOrdersByUserId(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    public Order getOrderById(Long orderId) {
        return orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }

    /**
     * Generate order number with format: yyyyMMddHHmm + zero-padded order ID
     * Example: 202511211559001 (2025-11-21 15:59, order ID 1)
     */
    private String generateOrderNumber(Long orderId) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMddHHmm");
        String timestamp = LocalDateTime.now().format(formatter);
        // Pad order ID to 3 digits
        String paddedId = String.format("%03d", orderId);
        return timestamp + paddedId;
    }

    private void createUserCourse(Long userId, Long courseId) {
        UserCourse userCourse = new UserCourse();
        userCourse.setUserId(userId);
        userCourse.setCourseId(courseId);
        userCourseRepository.save(userCourse);
    }
}
