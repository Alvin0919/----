package com.waterball.academy.controller;

import com.waterball.academy.dto.PaymentResponse;
import com.waterball.academy.service.OrderService;
import com.waterball.academy.util.TokenUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // Create a new order (Step 1)
    @PostMapping
    public ResponseEntity<com.waterball.academy.dto.OrderDto> createOrder(
            @RequestBody CreateOrderRequest request,
            @RequestHeader("Authorization") String authHeader) {

        Long userId = getUserIdFromToken(authHeader);
        if (userId == null)
            return ResponseEntity.status(401).build();

        com.waterball.academy.domain.Order order = orderService.createOrder(userId, request.getCourseId());
        return ResponseEntity.ok(mapToDto(order));
    }

    // Get order details
    @GetMapping("/{orderId}")
    public ResponseEntity<com.waterball.academy.dto.OrderDto> getOrder(
            @PathVariable Long orderId,
            @RequestHeader("Authorization") String authHeader) {

        Long userId = getUserIdFromToken(authHeader);
        if (userId == null)
            return ResponseEntity.status(401).build();

        com.waterball.academy.domain.Order order = orderService.getOrderById(orderId);
        // Security check: ensure order belongs to user
        if (!order.getUserId().equals(userId)) {
            return ResponseEntity.status(403).build();
        }
        return ResponseEntity.ok(mapToDto(order));
    }

    // Pay for an order (Step 2)
    @PostMapping("/{orderId}/pay")
    public ResponseEntity<PaymentResponse> payOrder(
            @PathVariable Long orderId,
            @RequestHeader("Authorization") String authHeader,
            @RequestBody(required = false) PayOrderRequest request) {

        Long userId = getUserIdFromToken(authHeader);
        if (userId == null)
            return ResponseEntity.status(401).build();

        try {
            Long expectedCourseId = request != null ? request.getCourseId() : null;
            orderService.payOrder(userId, orderId, expectedCourseId);
            com.waterball.academy.domain.Order order = orderService.getOrderById(orderId);
            PaymentResponse response = new PaymentResponse(true, "Order paid successfully", order.getCourseId());
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            PaymentResponse response = new PaymentResponse(false, e.getMessage(), null);
            return ResponseEntity.badRequest().body(response);
        }
    }

    @GetMapping("/my-orders")
    public ResponseEntity<java.util.List<com.waterball.academy.dto.OrderDto>> getMyOrders(
            @RequestHeader(value = "Authorization", required = false) String authHeader) {

        Long userId = getUserIdFromToken(authHeader);
        if (userId == null)
            return ResponseEntity.status(401).build();

        java.util.List<com.waterball.academy.domain.Order> orders = orderService.getOrdersByUserId(userId);
        java.util.List<com.waterball.academy.dto.OrderDto> dtos = orders.stream()
                .map(this::mapToDto)
                .toList();

        return ResponseEntity.ok(dtos);
    }

    private com.waterball.academy.dto.OrderDto mapToDto(com.waterball.academy.domain.Order order) {
        return new com.waterball.academy.dto.OrderDto(
                order.getId(),
                order.getUserId(),
                order.getCourseId(),
                order.getAmount(),
                order.getStatus().name(),
                order.getCreatedAt(),
                order.getPaidAt(),
                order.getOrderNumber());
    }

    private Long getUserIdFromToken(String authHeader) {
        String token = TokenUtil.extractToken(authHeader);
        if (token == null)
            return null;
        return TokenUtil.parseUserId(token);
    }

    // DTO
    public static class CreateOrderRequest {
        private Long courseId;

        public Long getCourseId() {
            return courseId;
        }

        public void setCourseId(Long courseId) {
            this.courseId = courseId;
        }
    }

    public static class PayOrderRequest {
        private Long courseId;

        public Long getCourseId() {
            return courseId;
        }

        public void setCourseId(Long courseId) {
            this.courseId = courseId;
        }
    }
}
