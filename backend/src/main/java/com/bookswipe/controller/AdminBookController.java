
package com.bookswipe.controller;

import com.bookswipe.dto.BookResponseDTO;
import com.bookswipe.enums.BookVerificationStatus;
import com.bookswipe.model.Book;
import com.bookswipe.service.BookService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin/books")
public class AdminBookController {

    private final BookService bookService;

    public AdminBookController(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping("/pending")
    public ResponseEntity<List<BookResponseDTO>> getPendingBooks(
            Authentication authentication) {

        String email = authentication.getName();

        List<BookResponseDTO> books = bookService.getPendingBooks(email)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        return ResponseEntity.ok(books);
    }

    private BookResponseDTO convertToDTO(Book book) {
        return new BookResponseDTO(
                book.getId(),
                book.getTitle(),
                book.getAuthor(),
                book.getGenre(),
                book.getPremise(),
                book.getPublishedYear(),
                book.getLanguage(),
                book.getCoverImage(),
                book.getFullDescription(),
                book.getPublisher(),
                book.getIsbn(),
                book.getPages(),
                book.getVerificationStatus());
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<BookResponseDTO> approveBook(
            @PathVariable Long id,
            Authentication authentication) {

        String email = authentication.getName();

        Book book = bookService.updateVerificationStatus(
                email,
                id,
                BookVerificationStatus.VERIFIED);

        return ResponseEntity.ok(convertToDTO(book));
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<BookResponseDTO> rejectBook(
            @PathVariable Long id,
            Authentication authentication) {

        String email = authentication.getName();

        Book book = bookService.updateVerificationStatus(
                email,
                id,
                BookVerificationStatus.REJECTED);

        return ResponseEntity.ok(convertToDTO(book));
    }
}
