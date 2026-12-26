package com.bookswipe.service;

import com.bookswipe.model.Book;
import com.bookswipe.model.Swipe;
import com.bookswipe.model.User;
import com.bookswipe.repository.BookRepository;
import com.bookswipe.repository.SwipeRepository;
import com.bookswipe.repository.UserRepository;
import java.util.List;

import org.springframework.stereotype.Service;

import com.bookswipe.dto.SwipeResponseDTO;
import java.util.stream.Collectors;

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

    public Swipe createSwipe(Long userId, Long bookId, String action) {

        // Validate action
        if (action == null ||
                (!action.equalsIgnoreCase("LIKE")
                        && !action.equalsIgnoreCase("PASS"))) {

            throw new IllegalArgumentException(
                    "Action must be LIKE or PASS");
        }

        // Find user
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Find book
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        // Prevent duplicate swipe
        if (swipeRepository.findByUserAndBook(user, book).isPresent()) {
            throw new IllegalArgumentException(
                    "You have already swiped on this book");
        }

        // Create swipe
        Swipe swipe = new Swipe();
        swipe.setUser(user);
        swipe.setBook(book);
        swipe.setAction(action.toUpperCase());

        return swipeRepository.save(swipe);
    }

    public List<SwipeResponseDTO> getUserSwipes(Long userId) {

        User user = userRepository.findById(userId)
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
}