import api from "./api";

export function getAllBooks() {
    return api.get("/books");
}

export function addBook(bookData) {
    return api.post("/books", bookData);
}
