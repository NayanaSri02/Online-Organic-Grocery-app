package com.organic.grocery.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.organic.grocery.model.Order;
import com.organic.grocery.service.OrderService;

@RestController
@RequestMapping("/orders")
@CrossOrigin
public class OrderController {

    @Autowired
    private OrderService service;

    @PostMapping("/place")
    public Order place(@RequestBody Order order) {
        return service.placeOrder(order);
    }

    @GetMapping("/user/{userId}")
    public List<Order> userOrders(@PathVariable Long userId) {
        return service.getUserOrders(userId);
    }

    @GetMapping("/all")
    public List<Order> allOrders() {
        return service.getAllOrders();
    }

    @PutMapping("/update/{id}")
    public Order update(@PathVariable Long id, @RequestParam String status) {
        return service.updateStatus(id, status);
    }
}
