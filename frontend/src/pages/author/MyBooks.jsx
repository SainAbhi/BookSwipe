
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getMyBooks, deleteBook } from "../../services/bookService";
import "./MyBooks.css";

function MyBooks() {
    const navigate = useNavigate();

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Initial data loading
    useEffect(() => {
        let ignore = false;

        async function loadBooks() {
            try {
                const response = await getMyBooks();

                if (!ignore) {
                    setBooks(response.data);
                }
            } catch (err) {
                console.error("Error fetching author's books:", err);

                if (!ignore) {
                    setError("Unable to load your books.");
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        }

        loadBooks();

        return () => {
            ignore = true;
        };
    }, []);

    // Refresh books
    async function fetchBooks() {
        try {
            setLoading(true);
            setError("");

            const response = await getMyBooks();
            setBooks(response.data);
        } catch (err) {
            console.error("Error fetching author's books:", err);
            setError("Unable to load your books.");
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(id) {
        if (!window.confirm("Are you sure you want to delete this book?")) {
            return;
        }

        try {
            await deleteBook(id);

            setBooks(previousBooks =>
                previousBooks.filter(book => book.id !== id)
            );
        } catch (err) {
            console.error("Error deleting book:", err);
            alert("Unable to delete book.");
        }
    }

    if (loading) {
        return (
            <div className="my-books-message">
                <h2>Loading your books...</h2>
            </div>
        );
    }

    if (error) {
        return (
            <div className="my-books-message">
                <p>{error}</p>
                <button onClick={fetchBooks}>Try Again</button>
            </div>
        );
    }

    return (
        <div className="my-books-container">
            <div className="my-books-header">
                <div>
                    <span className="my-books-label">AUTHOR WORKSPACE</span>
                    <h1>My Books</h1>
                    <p>Manage your submitted books and track their status.</p>
                </div>

                <button
                    className="add-book-button"
                    onClick={() => navigate("/author/add-book")}
                >
                    + Add New Book
                </button>
            </div>

            <div className="my-books-count">
                Total Submissions: <strong>{books.length}</strong>
            </div>

            {books.length === 0 ? (
                <div className="my-books-empty">
                    <div>📚</div>
                    <h2>No Books Submitted Yet</h2>
                    <p>
                        Your stories deserve to be discovered.
                        Submit your first book to get started.
                    </p>

                    <button
                        onClick={() => navigate("/author/add-book")}
                    >
                        Submit Your First Book
                    </button>
                </div>
            ) : (
                <div className="my-books-grid">
                    {books.map(book => (
                        <div className="my-book-card" key={book.id}>
                            <div className="my-book-cover">
                                {book.coverImage ? (
                                    <img
                                        src={book.coverImage}
                                        alt={book.title}
                                    />
                                ) : (
                                    <span>📖</span>
                                )}
                            </div>

                            <div className="my-book-content">
                                <span className="my-book-genre">
                                    {book.genre}
                                </span>

                                <h3>{book.title}</h3>
                                <p className="my-book-author">
                                    by {book.author}
                                </p>

                                <div className="my-book-status">
                                    <span>Status</span>

                                    <strong
                                        className={`status-${(book.verificationStatus || "pending").toLowerCase()}`}
                                    >
                                        {book.verificationStatus || "PENDING"}
                                    </strong>
                                </div>

                                <button
                                    className="delete-book-button"
                                    onClick={() => handleDelete(book.id)}
                                >
                                    Delete Book
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyBooks;
