import api from "./api";

// Register a new user
export function registerUser(userData) {
    return api.post("/users/register", userData);
}

// Login an existing user
export function loginUser(credentials) {
    return api.post("/users/login", credentials);
}