package com.bookswipe.dto;

import com.bookswipe.enums.BookVerificationStatus;

public class BookResponseDTO {

    private Long id;
    private String title;
    private String author;
    private String genre;
    private String premise;
    private Integer publishedYear;
    private String language;
    private String coverImage;
    private String fullDescription;
    private String publisher;
    private String isbn;
    private Integer pages;
    private BookVerificationStatus verificationStatus;

    public BookResponseDTO() {
    }

    public BookResponseDTO(
            Long id,
            String title,
            String author,
            String genre,
            String premise,
            Integer publishedYear,
            String language,
            String coverImage,
            String fullDescription,
            String publisher,
            String isbn,
            Integer pages,
            BookVerificationStatus verificationStatus) {

        this.id = id;
        this.title = title;
        this.author = author;
        this.genre = genre;
        this.premise = premise;
        this.publishedYear = publishedYear;
        this.language = language;
        this.coverImage = coverImage;
        this.fullDescription = fullDescription;
        this.publisher = publisher;
        this.isbn = isbn;
        this.verificationStatus = verificationStatus;
        this.pages = pages;
    }

    public Long getId() {
        return id;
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

    public Integer getPublishedYear() {
        return publishedYear;
    }

    public String getLanguage() {
        return language;
    }

    public String getCoverImage() {
        return coverImage;
    }

    public String getFullDescription() {
        return fullDescription;
    }

    public String getPublisher() {
        return publisher;
    }

    public String getIsbn() {
        return isbn;
    }

    public Integer getPages() {
        return pages;
    }

    public BookVerificationStatus getVerificationStatus() {
        return verificationStatus;
    }
}
