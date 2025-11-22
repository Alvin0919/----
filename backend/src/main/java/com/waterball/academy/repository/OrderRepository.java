package com.waterball.academy.repository;

import com.waterball.academy.domain.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    @Query("SELECT o FROM Order o WHERE o.createdAt BETWEEN :from AND :to")
    List<Order> findByCreatedAtBetween(@Param("from") LocalDateTime from, @Param("to") LocalDateTime to);

    @Query("SELECT o FROM Order o WHERE o.status = 'PAID' AND o.paidAt BETWEEN :from AND :to")
    List<Order> findPaidOrdersBetween(@Param("from") LocalDateTime from, @Param("to") LocalDateTime to);

    List<Order> findByUserId(Long userId);

    List<Order> findByCourseId(Long courseId);

    @Query("SELECT o FROM Order o WHERE o.userId = :userId AND o.courseId = :courseId AND o.status = :status ORDER BY o.createdAt DESC LIMIT 1")
    java.util.Optional<Order> findFirstByUserIdAndCourseIdAndStatusOrderByCreatedAtDesc(
            @Param("userId") Long userId,
            @Param("courseId") Long courseId,
            @Param("status") Order.OrderStatus status);
}
