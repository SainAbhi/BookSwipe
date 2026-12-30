
package com.bookswipe.service;

import com.bookswipe.dto.BookResponseDTO;
import com.bookswipe.enums.BookVerificationStatus;
import com.bookswipe.enums.UserRole;
import com.bookswipe.model.Book;
import com.bookswipe.model.User;
import com.bookswipe.repository.BookRepository;
import com.bookswipe.repository.UserRepository;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;

import java.time.LocalDateTime;

@Service
public class BookService {

        private final BookRepository bookRepository;
        private final UserRepository userRepository;

        public BookService(
                        BookRepository bookRepository,
                        UserRepository userRepository) {
                this.bookRepository = bookRepository;
                this.userRepository = userRepository;
        }

        // Find the authenticated user
        private User getUser(String email) {
                return userRepository.findByEmail(email)
                                .orElseThrow(() -> new RuntimeException("User not found"));
        }

        // Get all verified books for discovery
        public List<Book> getAllBooks() {
                return bookRepository.findByVerificationStatus(
                                BookVerificationStatus.VERIFIED);
        }

        // Get a single verified book
        public Optional<Book> getBookById(Long id) {
                return getVerifiedBookById(id);
        }

        private String normalizeIsbn(String isbn) {

                if (isbn == null || isbn.isBlank()) {
                        return null;
                }

                return isbn.replaceAll("[\\s-]", "")
                                .toUpperCase();
        }

        private String canonicalizeIsbn(String isbn) {

                String normalized = normalizeIsbn(isbn);

                if (normalized == null) {
                        return null;
                }

                // Validate ISBN-13
                if (normalized.length() == 13) {

                        if (!normalized.matches("\\d{13}")) {
                                throw new IllegalArgumentException("Invalid ISBN-13 format");
                        }

                        int sum = 0;

                        for (int i = 0; i < 12; i++) {
                                int digit = Character.getNumericValue(normalized.charAt(i));

                                sum += (i % 2 == 0) ? digit : digit * 3;
                        }

                        int checkDigit = (10 - (sum % 10)) % 10;

                        if (checkDigit != Character.getNumericValue(normalized.charAt(12))) {
                                throw new IllegalArgumentException("Invalid ISBN-13 checksum");
                        }

                        return normalized;
                }

                // Validate ISBN-10
                if (normalized.length() == 10) {

                        if (!normalized.matches("\\d{9}[\\dX]")) {
                                throw new IllegalArgumentException("Invalid ISBN-10 format");
                        }

                        int sum = 0;

                        for (int i = 0; i < 10; i++) {

                                int digit = normalized.charAt(i) == 'X'
                                                ? 10
                                                : Character.getNumericValue(normalized.charAt(i));

                                sum += digit * (10 - i);
                        }

                        if (sum % 11 != 0) {
                                throw new IllegalArgumentException("Invalid ISBN-10 checksum");
                        }

                        // Convert valid ISBN-10 into ISBN-13
                        String firstTwelveDigits = "978" + normalized.substring(0, 9);

                        sum = 0;

                        for (int i = 0; i < 12; i++) {

                                int digit = Character.getNumericValue(firstTwelveDigits.charAt(i));

                                sum += (i % 2 == 0) ? digit : digit * 3;
                        }

                        int checkDigit = (10 - (sum % 10)) % 10;

                        return firstTwelveDigits + checkDigit;
                }

                throw new IllegalArgumentException("ISBN must contain 10 or 13 characters");
        }

        // Only AUTHORS can submit books

        public Book addBook(String email, Book book) {

                User user = getUser(email);

                if (user.getRole() != UserRole.AUTHOR) {
                        throw new SecurityException("Only authors can submit books");
                }

                String normalizedIsbn = canonicalizeIsbn(book.getIsbn());

                // Check duplicate ISBN.
                if (normalizedIsbn != null) {

                        if (bookRepository.existsByNormalizedIsbn(normalizedIsbn)) {
                                throw new IllegalArgumentException(
                                                "A book with this ISBN already exists");
                        }

                        book.setNormalizedIsbn(normalizedIsbn);
                }

                // If ISBN is missing, check title + author + publisher.
                else {

                        boolean duplicate = bookRepository
                                        .existsByTitleIgnoreCaseAndAuthorIgnoreCaseAndPublisherIgnoreCase(
                                                        book.getTitle(),
                                                        book.getAuthor(),
                                                        book.getPublisher());

                        if (duplicate) {
                                throw new IllegalArgumentException(
                                                "A book with the same title, author and publisher already exists");
                        }

                        book.setNormalizedIsbn(null);
                }

                book.setSubmittedBy(user);
                book.setVerificationStatus(BookVerificationStatus.PENDING);

                return bookRepository.save(book);
        }

        // AUTHORS can update their own books.
        // ADMINS can update any book.
        public Book updateBook(
                        String email,
                        Long id,
                        Book updatedBook) {

                User user = getUser(email);

                Book existingBook = bookRepository.findById(id)
                                .orElseThrow(() -> new RuntimeException("Book not found"));

                boolean isAdmin = user.getRole() == UserRole.ADMIN;

                boolean isOwner = existingBook.getSubmittedBy() != null
                                && existingBook.getSubmittedBy().getId().equals(user.getId());

                if (!isAdmin && !isOwner) {
                        throw new SecurityException(
                                        "You can only update your own books");
                }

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

                // Normalize and check ISBN
                String normalizedIsbn = canonicalizeIsbn(updatedBook.getIsbn());

                if (normalizedIsbn != null) {

                        boolean duplicate = bookRepository
                                        .existsByNormalizedIsbnAndIdNot(
                                                        normalizedIsbn,
                                                        id);

                        if (duplicate) {
                                throw new IllegalArgumentException(
                                                "A book with this ISBN already exists");
                        }

                } else {

                        // Check title + author + publisher if ISBN is missing
                        boolean duplicate = bookRepository
                                        .existsByTitleIgnoreCaseAndAuthorIgnoreCaseAndPublisherIgnoreCaseAndIdNot(
                                                        updatedBook.getTitle(),
                                                        updatedBook.getAuthor(),
                                                        updatedBook.getPublisher(),
                                                        id);

                        if (duplicate) {
                                throw new IllegalArgumentException(
                                                "A book with the same title, author and publisher already exists");
                        }
                }

                existingBook.setNormalizedIsbn(normalizedIsbn);

                return bookRepository.save(existingBook);
        }

        // AUTHORS can delete their own books.
        // ADMINS can delete any book.
        public void deleteBook(String email, Long id) {

                User user = getUser(email);

                Book book = bookRepository.findById(id)
                                .orElseThrow(() -> new RuntimeException("Book not found"));

                boolean isAdmin = user.getRole() == UserRole.ADMIN;

                boolean isOwner = book.getSubmittedBy() != null
                                && book.getSubmittedBy().getId().equals(user.getId());

                if (!isAdmin && !isOwner) {
                        throw new SecurityException(
                                        "You can only delete your own books");
                }

                bookRepository.delete(book);
        }

        // Only ADMINS can view pending submissions
        public List<Book> getPendingBooks(String email) {

                User user = getUser(email);

                if (user.getRole() != UserRole.ADMIN) {
                        throw new SecurityException(
                                        "Only admins can review submissions");
                }

                return bookRepository.findByVerificationStatus(
                                BookVerificationStatus.PENDING);
        }

        // Only ADMINS can approve or reject books
        public Book updateVerificationStatus(
                        String email,
                        Long id,
                        BookVerificationStatus status) {

                User user = getUser(email);

                if (user.getRole() != UserRole.ADMIN) {
                        throw new SecurityException(
                                        "Only admins can review submissions");
                }

                Book book = bookRepository.findById(id)
                                .orElseThrow(() -> new RuntimeException("Book not found"));

                if (book.getVerificationStatus() != BookVerificationStatus.PENDING) {
                        throw new IllegalStateException(
                                        "Only pending books can be reviewed");
                }

                if (status != BookVerificationStatus.VERIFIED
                                && status != BookVerificationStatus.REJECTED) {
                        throw new IllegalArgumentException(
                                        "Status must be VERIFIED or REJECTED");
                }

                book.setVerificationStatus(status);

                return bookRepository.save(book);
        }

        // Get all verified books
        public List<Book> getVerifiedBooks() {
                return bookRepository.findByVerificationStatus(
                                BookVerificationStatus.VERIFIED);
        }

        // Get books available for a particular user's discovery
        public List<Book> getDiscoverableBooks(String email) {

                User user = getUser(email);

                LocalDateTime cooldownTime = LocalDateTime.now().minusDays(7);

                return bookRepository.findDiscoverableBooks(
                                user.getId(),
                                BookVerificationStatus.VERIFIED,
                                cooldownTime);
        }

        // Get a book only if it is verified
        public Optional<Book> getVerifiedBookById(Long id) {
                return bookRepository.findById(id)
                                .filter(book -> book.getVerificationStatus() == BookVerificationStatus.VERIFIED);
        }

        // Get all books submitted by the authenticated author
        public List<Book> getMyBooks(String email) {

                User user = getUser(email);

                return bookRepository.findBySubmittedBy(user);
        }
}
