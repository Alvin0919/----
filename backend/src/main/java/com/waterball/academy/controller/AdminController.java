package com.waterball.academy.controller;

import com.waterball.academy.domain.Course;
import com.waterball.academy.domain.Order;
import com.waterball.academy.dto.SalesSummary;
import com.waterball.academy.repository.CourseRepository;
import com.waterball.academy.repository.OrderRepository;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private final OrderRepository orderRepository;
    private final CourseRepository courseRepository;

    public AdminController(OrderRepository orderRepository, CourseRepository courseRepository) {
        this.orderRepository = orderRepository;
        this.courseRepository = courseRepository;
    }

    @GetMapping("/sales-summary")
    @SuppressWarnings("null")
    public ResponseEntity<List<SalesSummary>> getSalesSummary(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime from,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to) {

        // Get all orders in the period
        List<Order> orders = orderRepository.findByCreatedAtBetween(from, to);

        // Group by courseId
        Map<Long, List<Order>> ordersByCourse = orders.stream()
                .collect(Collectors.groupingBy(Order::getCourseId));

        List<SalesSummary> summaries = new ArrayList<>();

        for (Map.Entry<Long, List<Order>> entry : ordersByCourse.entrySet()) {
            Long courseId = entry.getKey();
            List<Order> courseOrders = entry.getValue();

            // Get course info
            Course course = courseRepository.findById(courseId).orElse(null);
            if (course == null)
                continue;

            // Count paid orders
            long paidCount = courseOrders.stream()
                    .filter(o -> o.getStatus() == Order.OrderStatus.PAID)
                    .count();

            SalesSummary summary = new SalesSummary(
                    courseId,
                    course.getTitle(),
                    (long) courseOrders.size(),
                    paidCount,
                    from,
                    to);
            summaries.add(summary);
        }

        return ResponseEntity.ok(summaries);
    }
}
