
import api from "./api";

export function getAllBooks() {
    return api.get("/books");
}

export function addBook(bookData) {
    return api.post("/books", bookData);
}

export function getMyBooks() {
    return api.get("/books/my-books");
}

export function updateBook(id, bookData) {
    return api.put(`/books/${id}`, bookData);
}

export function deleteBook(id) {
    return api.delete(`/books/${id}`);
}

export function getBookById(id) {
    return api.get(`/books/${id}`);
}

export function getCatalogueBooks() {
    return api.get("/books/catalogue");
}
