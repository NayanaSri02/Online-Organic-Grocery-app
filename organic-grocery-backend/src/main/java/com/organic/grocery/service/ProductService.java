package com.organic.grocery.service;

import java.util.List;
import com.organic.grocery.model.Product;

public interface ProductService {
    Product addProduct(Product product);
    List<Product> getAllProducts();
    List<Product> searchByName(String name);
    List<Product> getByCategory(String category);
    Product updateProduct(Long id, Product product);
    void deleteProduct(Long id);
}
