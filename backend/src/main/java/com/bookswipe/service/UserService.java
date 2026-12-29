package com.bookswipe.service;

import com.bookswipe.dto.RegisterRequestDTO;
import com.bookswipe.enums.UserRole;
import com.bookswipe.model.User;
import com.bookswipe.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.bookswipe.dto.LoginRequestDTO;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User registerUser(RegisterRequestDTO request) {

        // 1. Check whether email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException(
                    "Email is already registered");
        }

        // 2. Create a new User object
        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());

        // 3. Hash the password
        user.setPassword(
                passwordEncoder.encode(request.getPassword()));

        // 4. Assign default role
        user.setRole(UserRole.READER);

        // 5. Save user in PostgreSQL
        return userRepository.save(user);
    }

    public User loginUser(LoginRequestDTO request) {

        // 1. Find user using email
        User user = userRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException(
                        "Invalid email or password"));

        // 2. Verify password
        boolean passwordMatches = passwordEncoder.matches(
                request.getPassword(),
                user.getPassword());

        // 3. Reject incorrect password
        if (!passwordMatches) {
            throw new IllegalArgumentException(
                    "Invalid email or password");
        }

        // 4. Return authenticated user
        return user;
    }
}