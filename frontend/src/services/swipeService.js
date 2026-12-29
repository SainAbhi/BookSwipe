
import api from "./api";

// Create a swipe
export function createSwipe(bookId, action) {
    return api.post("/swipes", {
        bookId,
        action
    });
}

// Get logged-in user's swipes
export function getUserSwipes() {
    return api.get("/swipes");
}

// Remove a book from Readlist
export function removeLike(bookId) {
    return api.delete(`/swipes/${bookId}`);
}
