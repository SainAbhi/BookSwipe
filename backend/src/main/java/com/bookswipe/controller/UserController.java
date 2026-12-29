package com.bookswipe.controller;

import com.bookswipe.dto.RegisterRequestDTO;
import com.bookswipe.dto.UserResponseDTO;
import com.bookswipe.model.User;
import com.bookswipe.service.UserService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import com.bookswipe.dto.LoginRequestDTO;

import com.bookswipe.service.JwtService;
import com.bookswipe.dto.AuthResponseDTO;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final JwtService jwtService;

    public UserController(UserService userService, JwtService jwtService) {
        this.userService = userService;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(
            @Valid @RequestBody RegisterRequestDTO request) {

        try {

            User user = userService.registerUser(request);

            UserResponseDTO response = new UserResponseDTO(
                    user.getId(),
                    user.getName(),
                    user.getEmail(),
                    user.getRole());

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(response);

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequestDTO request) {

        try {
            // Verify email and password
            User user = userService.loginUser(request);

            // Generate JWT token
            String token = jwtService.generateToken(
                    user.getId(),
                    user.getEmail(),
                    user.getRole().name());

            // Prepare response
            AuthResponseDTO response = new AuthResponseDTO(
                    user.getId(),
                    user.getName(),
                    user.getEmail(),
                    user.getRole(),
                    token);

            return ResponseEntity.ok(response);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(401).body(e.getMessage());
        }
    }
}