package com.bookswipe.repository;

import com.bookswipe.model.Swipe;
import com.bookswipe.model.User;
import com.bookswipe.model.Book;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface SwipeRepository extends JpaRepository<Swipe, Long> {

    Optional<Swipe> findByUserAndBook(User user, Book book);

    List<Swipe> findByUser(User user);

    List<Swipe> findByUserAndAction(User user, String action);

    void deleteByUserAndBookAndAction(
        User user,
        Book book,
        String action
    );
}