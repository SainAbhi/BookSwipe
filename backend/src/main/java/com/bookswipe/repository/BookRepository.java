
package com.bookswipe.repository;

import com.bookswipe.model.Book;
import com.bookswipe.enums.BookVerificationStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookRepository extends JpaRepository<Book, Long> {

    List<Book> findByVerificationStatus(
            BookVerificationStatus verificationStatus
    );

}
