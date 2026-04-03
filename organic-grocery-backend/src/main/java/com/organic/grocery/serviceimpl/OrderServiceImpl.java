package com.organic.grocery.serviceimpl;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.organic.grocery.model.Order;
import com.organic.grocery.repository.OrderRepository;
import com.organic.grocery.service.OrderService;

@Service
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderRepository repo;

    @Autowired
    private com.organic.grocery.repository.ProductRepository productRepo;

    public Order placeOrder(Order order) {
        order.setStatus("PLACED");
        if (order.getItems() != null) {
            for (com.organic.grocery.model.OrderItem item : order.getItems()) {
                item.setOrder(order);
                if (item.getProduct() != null && item.getProduct().getId() != null) {
                    item.setProduct(productRepo.findById(item.getProduct().getId()).orElse(null));
                }
            }
        }
        return repo.save(order);
    }

    public List<Order> getUserOrders(Long userId) {
        return repo.findByUserId(userId);
    }

    public List<Order> getAllOrders() {
        return repo.findAll();
    }

    public Order updateStatus(Long id, String status) {
        Order order = repo.findById(id).orElseThrow();
        order.setStatus(status);
        return repo.save(order);
    }
}
