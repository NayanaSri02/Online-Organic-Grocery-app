package com.organic.grocery.service;

import java.util.List;
import com.organic.grocery.model.Order;

public interface OrderService {
    Order placeOrder(Order order);
    List<Order> getUserOrders(Long userId);
    List<Order> getAllOrders();
    Order updateStatus(Long id, String status);
}
