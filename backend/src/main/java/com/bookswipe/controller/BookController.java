
package com.bookswipe.controller;

import com.bookswipe.dto.BookRequestDTO;
import com.bookswipe.dto.BookResponseDTO;
import com.bookswipe.model.Book;
import com.bookswipe.service.BookService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "http://localhost:5173")
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    // Convert Entity to Response DTO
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

    // Convert Request DTO to Entity
    private Book convertToEntity(BookRequestDTO dto) {

        Book book = new Book();

        book.setTitle(dto.getTitle());
        book.setAuthor(dto.getAuthor());
        book.setGenre(dto.getGenre());
        book.setPremise(dto.getPremise());
        book.setPublishedYear(dto.getPublishedYear());
        book.setLanguage(dto.getLanguage());
        book.setCoverImage(dto.getCoverImage());
        book.setFullDescription(dto.getFullDescription());
        book.setPublisher(dto.getPublisher());
        book.setIsbn(dto.getIsbn());
        book.setPages(dto.getPages());

        return book;
    }

    // GET personalized discovery books
    @GetMapping
    public ResponseEntity<List<BookResponseDTO>> getAllBooks(
            Authentication authentication) {

        List<BookResponseDTO> books = bookService
                .getDiscoverableBooks(authentication.getName())
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        return ResponseEntity.ok(books);
    }

    // GET complete verified book catalogue
    @GetMapping("/catalogue")
    public ResponseEntity<List<BookResponseDTO>> getCatalogue() {

        List<BookResponseDTO> books = bookService
                .getVerifiedBooks()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        return ResponseEntity.ok(books);
    }

    // GET a verified book by ID
    @GetMapping("/{id}")
    public ResponseEntity<BookResponseDTO> getBookById(
            @PathVariable Long id) {

        return bookService.getVerifiedBookById(id)
                .map(book -> ResponseEntity.ok(convertToDTO(book)))
                .orElse(ResponseEntity.notFound().build());
    }

    // GET books submitted by authenticated author
    @GetMapping("/my-books")
    public ResponseEntity<List<BookResponseDTO>> getMyBooks(
            Authentication authentication) {

        List<BookResponseDTO> books = bookService
                .getMyBooks(authentication.getName())
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        return ResponseEntity.ok(books);
    }

    // POST a new book
    @PostMapping
    public ResponseEntity<?> addBook(
            @Valid @RequestBody BookRequestDTO dto,
            Authentication authentication) {

        String email = authentication.getName();

        Book book = convertToEntity(dto);

        try {
            Book savedBook = bookService.addBook(email, book);

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(convertToDTO(savedBook));

        } catch (SecurityException exception) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(exception.getMessage());
        }
    }

    // PUT update a book
    @PutMapping("/{id}")
    public ResponseEntity<?> updateBook(
            @PathVariable Long id,
            @Valid @RequestBody BookRequestDTO dto,
            Authentication authentication) {

        String email = authentication.getName();

        Book updatedBook = convertToEntity(dto);

        try {
            Book savedBook = bookService.updateBook(
                    email, id, updatedBook);

            return ResponseEntity.ok(convertToDTO(savedBook));

        } catch (SecurityException exception) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(exception.getMessage());

        } catch (RuntimeException exception) {
            return ResponseEntity.notFound().build();
        }
    }

    // DELETE a book
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBook(
            @PathVariable Long id,
            Authentication authentication) {

        String email = authentication.getName();

        try {
            bookService.deleteBook(email, id);

            return ResponseEntity.noContent().build();

        } catch (SecurityException exception) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(exception.getMessage());

        } catch (RuntimeException exception) {
            return ResponseEntity.notFound().build();
        }
    }
}
