package com.bookswipe.dto;

import java.time.LocalDateTime;

public class SwipeResponseDTO {

    private Long id;
    private String action;
    private LocalDateTime createdAt;

    private Long bookId;
    private String title;
    private String author;
    private String genre;
    private String premise;

    public SwipeResponseDTO(
            Long id,
            String action,
            LocalDateTime createdAt,
            Long bookId,
            String title,
            String author,
            String genre,
            String premise) {

        this.id = id;
        this.action = action;
        this.createdAt = createdAt;
        this.bookId = bookId;
        this.title = title;
        this.author = author;
        this.genre = genre;
        this.premise = premise;
    }

    public Long getId() {
        return id;
    }

    public String getAction() {
        return action;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public Long getBookId() {
        return bookId;
    }

    public String getTitle() {
        return title;
    }

    public String getAuthor() {
        return author;
    }

    public String getGenre() {
        return genre;
    }

    public String getPremise() {
        return premise;
    }
}