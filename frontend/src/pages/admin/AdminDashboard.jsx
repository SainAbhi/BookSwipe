
import { useEffect, useState } from "react";
import {
    getPendingBooks,
    approveBook,
    rejectBook
} from "../../services/adminService";
import "./AdminDashboard.css";

function AdminDashboard() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [processingId, setProcessingId] = useState(null);

    // Initial data loading
    useEffect(() => {
        let ignore = false;

        async function loadBooks() {
            try {
                const response = await getPendingBooks();

                if (!ignore) {
                    setBooks(response.data);
                }
            } catch (err) {
                console.error("Error fetching pending books:", err);

                if (!ignore) {
                    setError("Unable to load pending books.");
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

    // Refresh pending books
    async function fetchBooks() {
        try {
            setLoading(true);
            setError("");

            const response = await getPendingBooks();
            setBooks(response.data);
        } catch (err) {
            console.error("Error fetching pending books:", err);
            setError("Unable to load pending books.");
        } finally {
            setLoading(false);
        }
    }

    async function handleVerification(id, status) {
        if (processingId !== null) return;

        const action = status === "VERIFIED" ? "approve" : "reject";

        if (!window.confirm(`Are you sure you want to ${action} this book?`)) {
            return;
        }

        setProcessingId(id);

        try {
            if (status === "VERIFIED") {
                await approveBook(id);
            } else {
                await rejectBook(id);
            }

            setBooks(previous =>
                previous.filter(book => book.id !== id)
            );
        } catch (err) {
            console.error("Error updating book status:", err);
            alert("Unable to update book status.");
        } finally {
            setProcessingId(null);
        }
    }

    if (loading) {
        return (
            <div className="admin-message">
                <h2>Loading pending books...</h2>
            </div>
        );
    }

    if (error) {
        return (
            <div className="admin-message">
                <p>{error}</p>
                <button onClick={fetchBooks}>Try Again</button>
            </div>
        );
    }

    return (
        <div className="admin-dashboard">
            <div className="admin-header">
                <div>
                    <span className="admin-label">ADMIN WORKSPACE</span>
                    <h1>Book Moderation</h1>
                    <p>
                        Review submitted books and decide which stories
                        can be discovered by readers.
                    </p>
                </div>

                <button
                    className="admin-refresh-button"
                    onClick={fetchBooks}
                >
                    ↻ Refresh
                </button>
            </div>

            <div className="admin-stats">
                <div className="admin-stat-card">
                    <span>Pending Reviews</span>
                    <strong>{books.length}</strong>
                </div>
            </div>

            <div className="admin-section-heading">
                <h2>Pending Submissions</h2>
                <span>{books.length} books awaiting review</span>
            </div>

            {books.length === 0 ? (
                <div className="admin-empty">
                    <div>✓</div>
                    <h2>All Caught Up!</h2>
                    <p>
                        There are currently no books waiting for verification.
                    </p>
                </div>
            ) : (
                <div className="admin-book-list">
                    {books.map(book => (
                        <div className="admin-book-card" key={book.id}>
                            <div className="admin-book-cover">
                                {book.coverImage ? (
                                    <img
                                        src={book.coverImage}
                                        alt={book.title}
                                    />
                                ) : (
                                    <span>📖</span>
                                )}
                            </div>

                            <div className="admin-book-content">
                                <div className="admin-book-top">
                                    <span className="admin-pending-badge">
                                        PENDING
                                    </span>
                                    <span className="admin-book-id">
                                        ID: {book.id}
                                    </span>
                                </div>

                                <h3>{book.title}</h3>

                                <p className="admin-book-author">
                                    by {book.author}
                                </p>

                                <span className="admin-book-genre">
                                    {book.genre}
                                </span>

                                <p className="admin-book-premise">
                                    {book.premise}
                                </p>

                                <div className="admin-book-metadata">
                                    <span>Year: {book.publishedYear || "N/A"}</span>
                                    <span>Language: {book.language || "N/A"}</span>
                                    <span>Publisher: {book.publisher || "N/A"}</span>
                                    <span>ISBN: {book.isbn || "N/A"}</span>
                                    <span>Pages: {book.pages || "N/A"}</span>
                                </div>

                                <div className="admin-book-actions">
                                    <button
                                        className="approve-button"
                                        disabled={processingId !== null}
                                        onClick={() =>
                                            handleVerification(book.id, "VERIFIED")
                                        }
                                    >
                                        {processingId === book.id
                                            ? "Processing..."
                                            : "✓ Approve"}
                                    </button>

                                    <button
                                        className="reject-button"
                                        disabled={processingId !== null}
                                        onClick={() =>
                                            handleVerification(book.id, "REJECTED")
                                        }
                                    >
                                        {processingId === book.id
                                            ? "Processing..."
                                            : "✕ Reject"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default AdminDashboard;
