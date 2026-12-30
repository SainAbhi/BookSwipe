
package com.bookswipe.service;

import com.bookswipe.model.Book;
import com.bookswipe.model.Swipe;
import com.bookswipe.model.User;
import com.bookswipe.repository.BookRepository;
import com.bookswipe.repository.SwipeRepository;
import com.bookswipe.repository.UserRepository;

import com.bookswipe.dto.SwipeResponseDTO;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

@Service
public class SwipeService {

        private final SwipeRepository swipeRepository;
        private final UserRepository userRepository;
        private final BookRepository bookRepository;

        public SwipeService(
                        SwipeRepository swipeRepository,
                        UserRepository userRepository,
                        BookRepository bookRepository) {

                this.swipeRepository = swipeRepository;
                this.userRepository = userRepository;
                this.bookRepository = bookRepository;
        }

        // Create a swipe using the authenticated user's email
        public Swipe createSwipe(String email, Long bookId, String action) {

                if (action == null ||
                                (!action.equalsIgnoreCase("LIKE")
                                                && !action.equalsIgnoreCase("PASS"))) {

                        throw new IllegalArgumentException(
                                        "Action must be LIKE or PASS");
                }

                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new RuntimeException("User not found"));

                Book book = bookRepository.findById(bookId)
                                .orElseThrow(() -> new RuntimeException("Book not found"));

                String normalizedAction = action.toUpperCase();

                // Check whether the user has already swiped on this book
                var existingSwipe = swipeRepository.findByUserAndBook(user, book);

                if (existingSwipe.isPresent()) {

                        Swipe swipe = existingSwipe.get();

                        // A LIKE cannot be repeated
                        if (swipe.getAction().equals("LIKE")) {
                                throw new IllegalArgumentException(
                                                "You have already liked this book");
                        }

                        // Check whether the previous PASS is still within 7 days
                        if (swipe.getCreatedAt().isAfter(
                                        java.time.LocalDateTime.now().minusDays(7))) {

                                throw new IllegalArgumentException(
                                                "You can discover this book again after 7 days");
                        }

                        // Previous PASS has expired: update the existing record
                        swipe.setAction(normalizedAction);
                        swipe.setCreatedAt(java.time.LocalDateTime.now());

                        return swipeRepository.save(swipe);
                }

                // No previous swipe: create a new record
                Swipe swipe = new Swipe();
                swipe.setUser(user);
                swipe.setBook(book);
                swipe.setAction(normalizedAction);

                return swipeRepository.save(swipe);
        }

        // Get all swipes belonging to the authenticated user
        public List<SwipeResponseDTO> getUserSwipes(String email) {

                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new RuntimeException("User not found"));

                List<Swipe> swipes = swipeRepository.findByUser(user);

                return swipes.stream()
                                .map(swipe -> new SwipeResponseDTO(
                                                swipe.getId(),
                                                swipe.getAction(),
                                                swipe.getCreatedAt(),
                                                swipe.getBook().getId(),
                                                swipe.getBook().getTitle(),
                                                swipe.getBook().getAuthor(),
                                                swipe.getBook().getGenre(),
                                                swipe.getBook().getPremise()))
                                .collect(Collectors.toList());
        }

        // Remove a LIKE from the authenticated user's Readlist
        public void removeLike(String email, Long bookId) {

                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new RuntimeException("User not found"));

                Book book = bookRepository.findById(bookId)
                                .orElseThrow(() -> new RuntimeException("Book not found"));

                Swipe swipe = swipeRepository
                                .findByUserAndBook(user, book)
                                .orElseThrow(() -> new RuntimeException("Swipe not found"));

                if (!swipe.getAction().equals("LIKE")) {
                        throw new IllegalArgumentException(
                                        "This book is not in your Readlist");
                }

                swipeRepository.delete(swipe);
        }
}
