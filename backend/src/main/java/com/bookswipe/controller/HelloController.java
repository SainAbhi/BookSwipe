
package com.bookswipe.controller;

import com.bookswipe.dto.BookRequestDTO;
import com.bookswipe.dto.BookResponseDTO;
import com.bookswipe.model.Book;
import com.bookswipe.service.BookService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/books")
public class HelloController {

    private final BookService bookService;

    public HelloController(BookService bookService) {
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

    // GET all books

    @GetMapping
    public ResponseEntity<List<BookResponseDTO>> getAllBooks() {

        List<BookResponseDTO> books = bookService.getVerifiedBooks()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        return ResponseEntity.ok(books);
    }

    // GET book by ID
    @GetMapping("/{id}")
    public ResponseEntity<BookResponseDTO> getBookById(
            @PathVariable Long id) {
        return bookService.getVerifiedBookById(id)
                .map(book -> ResponseEntity.ok(convertToDTO(book)))
                .orElse(ResponseEntity.notFound().build());
    }

    // POST new book
    @PostMapping
    public ResponseEntity<BookResponseDTO> addBook(
            @Valid @RequestBody BookRequestDTO dto) {

        Book book = convertToEntity(dto);

        Book savedBook = bookService.addBook(book);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(convertToDTO(savedBook));
    }

    // PUT update book
    @PutMapping("/{id}")
    public ResponseEntity<BookResponseDTO> updateBook(
            @PathVariable Long id,
            @Valid @RequestBody BookRequestDTO dto) {

        Book updatedBook = convertToEntity(dto);

        try {
            Book savedBook = bookService.updateBook(id, updatedBook);

            return ResponseEntity.ok(convertToDTO(savedBook));

        } catch (RuntimeException exception) {
            return ResponseEntity.notFound().build();
        }
    }

    // DELETE book
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable Long id) {

        if (bookService.getBookById(id).isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        bookService.deleteBook(id);

        return ResponseEntity.noContent().build();
    }
}
