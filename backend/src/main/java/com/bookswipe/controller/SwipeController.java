package com.bookswipe.controller;

import com.bookswipe.model.Swipe;
import com.bookswipe.service.SwipeService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/swipes")
public class SwipeController {

    private final SwipeService swipeService;

    public SwipeController(SwipeService swipeService) {
        this.swipeService = swipeService;
    }

    @PostMapping
    public ResponseEntity<?> createSwipe(
            @RequestBody Map<String, Object> request) {

        try {
            Long userId = Long.valueOf(request.get("userId").toString());
            Long bookId = Long.valueOf(request.get("bookId").toString());

            String action = request.get("action").toString();

            Swipe swipe = swipeService.createSwipe(
                    userId,
                    bookId,
                    action);

            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Map.of(
                            "message", "Swipe saved successfully",
                            "swipeId", swipe.getId(),
                            "action", swipe.getAction()));

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(
                    Map.of("error", e.getMessage()));

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                    Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{userId}")
    public ResponseEntity<?> getUserSwipes(@PathVariable Long userId) {

        try {
            return ResponseEntity.ok(
                    swipeService.getUserSwipes(userId));

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                    Map.of("error", e.getMessage()));
        }
    }
}