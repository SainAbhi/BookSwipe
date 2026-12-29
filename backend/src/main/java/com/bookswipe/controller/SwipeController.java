
package com.bookswipe.controller;

import com.bookswipe.model.Swipe;
import com.bookswipe.service.SwipeService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/swipes")
public class SwipeController {

    private final SwipeService swipeService;

    public SwipeController(SwipeService swipeService) {
        this.swipeService = swipeService;
    }

    // Create a swipe
    @PostMapping
    public ResponseEntity<?> createSwipe(
            @RequestBody Map<String, Object> request,
            Authentication authentication) {

        try {
            String email = authentication.getName();

            Long bookId = Long.valueOf(request.get("bookId").toString());
            String action = request.get("action").toString();

            Swipe swipe = swipeService.createSwipe(
                    email,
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

    // Get logged-in user's swipes
    @GetMapping
    public ResponseEntity<?> getUserSwipes(Authentication authentication) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                swipeService.getUserSwipes(email));
    }

    // Remove a LIKE from Readlist
    @DeleteMapping("/{bookId}")
    public ResponseEntity<?> removeLike(
            @PathVariable Long bookId,
            Authentication authentication) {

        try {
            String email = authentication.getName();

            swipeService.removeLike(email, bookId);

            return ResponseEntity.ok(
                    Map.of("message", "Book removed from Readlist"));

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(
                    Map.of("error", e.getMessage()));

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                    Map.of("error", e.getMessage()));
        }
    }
}
