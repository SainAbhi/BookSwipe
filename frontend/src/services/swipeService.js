
import api from "./api";

// Save a LIKE or PASS action
export function createSwipe(userId, bookId, action) {
    return api.post("/swipes", {
        userId: userId,
        bookId: bookId,
        action: action
    });
}

// Retrieve all swipes made by a user
export function getUserSwipes(userId) {
    return api.get(`/swipes/${userId}`);
}
