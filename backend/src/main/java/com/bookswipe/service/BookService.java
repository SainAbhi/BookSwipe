package com.bookswipe.service;

import com.bookswipe.enums.BookVerificationStatus;
import com.bookswipe.model.Book;
import com.bookswipe.repository.BookRepository;
import java.util.List;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class BookService {

    private final BookRepository bookRepository;

    public BookService(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    // Get all books
    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    // Get book by ID
    public Optional<Book> getBookById(Long id) {
        return bookRepository.findById(id);
    }

    // Add a new book
    public Book addBook(Book book) {
        return bookRepository.save(book);
    }

    // Update a book
    public Book updateBook(Long id, Book updatedBook) {

        Book existingBook = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        existingBook.setTitle(updatedBook.getTitle());
        existingBook.setAuthor(updatedBook.getAuthor());
        existingBook.setGenre(updatedBook.getGenre());
        existingBook.setPremise(updatedBook.getPremise());
        existingBook.setPublishedYear(updatedBook.getPublishedYear());
        existingBook.setLanguage(updatedBook.getLanguage());
        existingBook.setCoverImage(updatedBook.getCoverImage());
        existingBook.setFullDescription(updatedBook.getFullDescription());
        existingBook.setPublisher(updatedBook.getPublisher());
        existingBook.setIsbn(updatedBook.getIsbn());
        existingBook.setPages(updatedBook.getPages());

        return bookRepository.save(existingBook);
    }

    // Delete a book
    public void deleteBook(Long id) {
        bookRepository.deleteById(id);
    }

    // Get books waiting for admin verification
    public List<Book> getPendingBooks() {

        return bookRepository.findByVerificationStatus(
                BookVerificationStatus.PENDING);
    }

    public Book updateVerificationStatus(
            Long id,
            BookVerificationStatus status) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        if (book.getVerificationStatus() != BookVerificationStatus.PENDING) {
            throw new IllegalStateException(
                    "Only pending books can be reviewed");
        }

        if (status != BookVerificationStatus.VERIFIED &&
                status != BookVerificationStatus.REJECTED) {
            throw new IllegalArgumentException(
                    "Status must be VERIFIED or REJECTED");
        }

        book.setVerificationStatus(status);

        return bookRepository.save(book);
    }

    public List<Book> getVerifiedBooks() {
        return bookRepository.findByVerificationStatus(
                BookVerificationStatus.VERIFIED);
    }

    public Optional<Book> getVerifiedBookById(Long id) {
        return bookRepository.findById(id)
                .filter(book -> book.getVerificationStatus() == BookVerificationStatus.VERIFIED);
    }

}
