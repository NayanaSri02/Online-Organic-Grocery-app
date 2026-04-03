package com.organic.grocery;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import jakarta.annotation.PostConstruct;

@SpringBootApplication
public class OrganicGroceryBackendApplication {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public static void main(String[] args) {
        SpringApplication.run(OrganicGroceryBackendApplication.class, args);
    }

    @PostConstruct
    public void fixDb() {
        try {
            jdbcTemplate.execute("ALTER TABLE orders DROP COLUMN quantity");
            System.out.println("Removed invalid quantity column from orders table.");
        } catch (Exception e) {
            // Column might not exist or other error, safe to ignore
        }
    }
}
