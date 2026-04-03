package com.organic.grocery.serviceimpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.organic.grocery.model.Cart;
import com.organic.grocery.model.Product;
import com.organic.grocery.repository.CartRepository;
import com.organic.grocery.repository.ProductRepository;
import com.organic.grocery.service.CartService;

@Service
public class CartServiceImpl implements CartService {

    @Autowired
    private CartRepository repo;

    @Autowired
    private ProductRepository productRepo;

    @Override
    public Cart addToCart(Cart cart) {

        // ✅ Fetch product price automatically
        Product product = productRepo.findById(cart.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        cart.setPrice(product.getPrice()); // ✅ set price

        return repo.save(cart);
    }

    @Override
    public List<Cart> getUserCart(Long userId) {
        return repo.findByUserId(userId);
    }

    @Override
    public void removeItem(Long id) {
        repo.deleteById(id);
    }

    @Override
    public void clearCart(Long userId) {
        repo.deleteByUserId(userId);
    }
}
