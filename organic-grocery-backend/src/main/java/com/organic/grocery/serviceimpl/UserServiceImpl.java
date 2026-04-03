package com.organic.grocery.serviceimpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.organic.grocery.model.Role;
import com.organic.grocery.model.User;
import com.organic.grocery.repository.UserRepository;
import com.organic.grocery.service.UserService;

@Service
public class UserServiceImpl implements UserService {

    private final PasswordEncoder passwordEncoder;

    @Autowired
    private UserRepository repo;

    // Constructor Injection
    public UserServiceImpl(PasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
    }

    // 🔐 REGISTER
    @Override
    public User register(User user) {

        // Assign role
        if (user.getEmail().contains("admin")) {
            user.setRole(Role.ADMIN);
        } else {
            user.setRole(Role.USER);
        }

        // 🔥 IMPORTANT: Encrypt password
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        return repo.save(user);
    }

    // 🔐 LOGIN
    @Override
    public User login(String email, String password) {

        User user = repo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 🔥 IMPORTANT: Compare encrypted password
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        return user;
    }
}
