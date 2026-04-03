package com.organic.grocery.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.organic.grocery.model.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserId(Long userId);
}
