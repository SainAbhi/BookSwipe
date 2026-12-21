package com.bookswipe.dto;

import jakarta.validation.constraints.*;

public class BookRequestDTO {

    @NotBlank(message = "Book title is required")
    private String title;

    @NotBlank(message = "Author name is required")
    private String author;
    
    @NotBlank(message = "Book Genre is required")
    private String genre;
    
    @NotBlank(message = "Book Premise is required")
    private String premise;
    
    @NotNull(message = "Published Year is required")
    @Min(value = 1000, message = "Published year is invalid")
    @Max(value = 2100, message = "Published year is invalid")
    private Integer publishedYear;

    @NotBlank(message = "Language is required")
    private String language;

    @NotBlank(message = "Cover Image is required")
    private String coverImage;

    @NotBlank(message = "Full Description is required")
    private String fullDescription;

    @NotBlank(message = "Publisher Name is required")
    private String publisher;

    @NotBlank(message = "ISBN is required")
    @Pattern(
        regexp = "^(?:[0-9]{9}[0-9Xx]|[0-9]{13})$",
        message = "ISBN must contain 10 or 13 characters"
    )
    private String isbn;

    @NotNull(message = "Number of Pages is required")
    @Min(value = 1, message = "Pages must be at least 1")
    private Integer pages;

    public BookRequestDTO() {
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
}
