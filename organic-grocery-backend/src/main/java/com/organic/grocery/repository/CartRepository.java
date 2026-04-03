package com.organic.grocery.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.organic.grocery.model.Cart;

public interface CartRepository extends JpaRepository<Cart, Long> {
    List<Cart> findByUserId(Long userId);

    @org.springframework.transaction.annotation.Transactional
    void deleteByUserId(Long userId);
}
