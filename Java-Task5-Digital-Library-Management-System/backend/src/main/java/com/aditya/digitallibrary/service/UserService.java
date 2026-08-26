package com.aditya.digitallibrary.service;

import com.aditya.digitallibrary.entity.User;

import java.util.List;

public interface UserService {

    User register(User user);

    User login(String email, String password);

    List<User> getAllUsers();

    User getUserById(Long id);

    User createUser(User user);

    User updateUser(Long id, User user);

    void deleteUser(Long id);
}