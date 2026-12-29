import api from "./api";

export function getPendingBooks() {
    return api.get("/admin/books/pending");
}

export function approveBook(id) {
    return api.put(`/admin/books/${id}/approve`);
}

export function rejectBook(id) {
    return api.put(`/admin/books/${id}/reject`);
}