
package com.bookswipe.repository;

import com.bookswipe.model.Book;
import com.bookswipe.model.User;
import com.bookswipe.enums.BookVerificationStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface BookRepository extends JpaRepository<Book, Long> {

    // Find books by verification status
    List<Book> findByVerificationStatus(
            BookVerificationStatus verificationStatus);

    // Find all books submitted by a particular author
    List<Book> findBySubmittedBy(User submittedBy);

    // Find a particular book belonging to a particular author
    Optional<Book> findByIdAndSubmittedBy(Long id, User submittedBy);

    boolean existsByNormalizedIsbn(String normalizedIsbn);

    boolean existsByNormalizedIsbnAndIdNot(
            String normalizedIsbn,
            Long id);

    boolean existsByTitleIgnoreCaseAndAuthorIgnoreCaseAndPublisherIgnoreCaseAndIdNot(
            String title,
            String author,
            String publisher,
            Long id);

    boolean existsByTitleIgnoreCaseAndAuthorIgnoreCaseAndPublisherIgnoreCase(
            String title,
            String author,
            String publisher);

    // Personalized discovery:
    // Exclude books liked by the user.
    // Exclude books passed within the last 7 days.
    @Query("""
        SELECT b FROM Book b
        WHERE b.verificationStatus = :status
        AND NOT EXISTS (
            SELECT s.id FROM Swipe s
            WHERE s.book = b
            AND s.user.id = :userId
            AND (
                s.action = 'LIKE'
                OR (
                    s.action = 'PASS'
                    AND s.createdAt > :cooldownTime
                )
            )
        )
        """)
    List<Book> findDiscoverableBooks(
            @Param("userId") Long userId,
            @Param("status") BookVerificationStatus status,
            @Param("cooldownTime") LocalDateTime cooldownTime);
}
