package com.bookswipe.model;

import jakarta.persistence.*;
import com.bookswipe.enums.BookVerificationStatus;
import com.bookswipe.model.User;

@Entity
@Table(name = "books")
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String author;
    private String genre;

    @Column(length = 1000)
    private String premise;

    private Integer publishedYear;
    private String language;

    @Column(length = 1000)
    private String coverImage;

    @Column(columnDefinition = "TEXT")
    private String fullDescription;

    private String publisher;
    private String isbn;
    @Column(unique = true, length = 13)
    private String normalizedIsbn;

    private Integer pages;

    @Enumerated(EnumType.STRING)
    private BookVerificationStatus verificationStatus = BookVerificationStatus.PENDING;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "submitted_by_id")
    private User submittedBy;

    public Book() {
    }

    // Getters and Setters

    public User getSubmittedBy() {
        return submittedBy;
    }

    public void setSubmittedBy(User submittedBy) {
        this.submittedBy = submittedBy;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getGenre() {
        return genre;
    }

    public void setGenre(String genre) {
        this.genre = genre;
    }

    public String getPremise() {
        return premise;
    }

    public void setPremise(String premise) {
        this.premise = premise;
    }

    public Integer getPublishedYear() {
        return publishedYear;
    }

    public void setPublishedYear(Integer publishedYear) {
        this.publishedYear = publishedYear;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }

    public String getCoverImage() {
        return coverImage;
    }

    public void setCoverImage(String coverImage) {
        this.coverImage = coverImage;
    }

    public String getFullDescription() {
        return fullDescription;
    }

    public void setFullDescription(String fullDescription) {
        this.fullDescription = fullDescription;
    }

    public String getPublisher() {
        return publisher;
    }

    public void setPublisher(String publisher) {
        this.publisher = publisher;
    }

    public String getIsbn() {
        return isbn;
    }

    public void setIsbn(String isbn) {
        this.isbn = isbn;
    }

    public Integer getPages() {
        return pages;
    }

    public void setPages(Integer pages) {
        this.pages = pages;
    }

    public BookVerificationStatus getVerificationStatus() {
        return verificationStatus;
    }

    public void setVerificationStatus(BookVerificationStatus verificationStatus) {
        this.verificationStatus = verificationStatus;
    }

    public String getNormalizedIsbn() {
        return normalizedIsbn;
    }

    public void setNormalizedIsbn(String normalizedIsbn) {
        this.normalizedIsbn = normalizedIsbn;
    }

}
