package com.organic.grocery.service;

import java.util.List;
import com.organic.grocery.model.Cart;

public interface CartService {
    Cart addToCart(Cart cart);
    List<Cart> getUserCart(Long userId);
    void removeItem(Long id);
    void clearCart(Long userId);
}
