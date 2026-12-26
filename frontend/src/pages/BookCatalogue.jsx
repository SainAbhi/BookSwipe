
import { useState, useEffect } from "react";
import { getAllBooks } from "../services/bookService";

function BookCatalogue() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Function to fetch books
    async function fetchBooks() {
        setLoading(true);
        setError("");

        try {
            const response = await getAllBooks();
            setBooks(response.data);
        } catch (err) {
            console.error("Error fetching books:", err);
            setError("Unable to load books. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    // Fetch books when component loads
    useEffect(() => {
        fetchBooks();
    }, []);

    return (
        <div>
            <h2>Book Catalogue</h2>

            <button onClick={fetchBooks} disabled={loading}>
                {loading ? "Refreshing..." : "Refresh Books"}
            </button>

            {loading ? (
                <p>Loading books...</p>
            ) : error ? (
                <p>{error}</p>
            ) : books.length === 0 ? (
                <p>No books available right now.</p>
            ) : (
                books.map((book) => (
                    <div key={book.id}>
                        <h3>{book.title}</h3>
                        <p>Author: {book.author}</p>
                        <p>Genre: {book.genre}</p>
                        <hr />
                    </div>
                ))
            )}
        </div>
    );
}

export default BookCatalogue;
