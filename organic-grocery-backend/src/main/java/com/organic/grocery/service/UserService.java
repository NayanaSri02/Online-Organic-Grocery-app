package com.organic.grocery.service;

import com.organic.grocery.model.User;

public interface UserService {
    User register(User user);
    User login(String email, String password);
}
