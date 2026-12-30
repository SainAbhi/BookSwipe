import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getBookById } from "../services/bookService";
import "./BookDetails.css";

function BookDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchBook() {
            try {
                setLoading(true);
                setError("");

                const response = await getBookById(id);
                setBook(response.data);
            } catch (err) {
                console.error("Error fetching book:", err);
                setError("Unable to load book details.");
            } finally {
                setLoading(false);
            }
        }

        fetchBook();
    }, [id]);

    if (loading) {
        return (
            <div className="book-details-message">
                <h2>Loading book details...</h2>
            </div>
        );
    }

    if (error || !book) {
        return (
            <div className="book-details-message">
                <h2>{error || "Book not found!"}</h2>
                <button onClick={() => navigate("/catalogue")}>
                    Back to Catalogue
                </button>
            </div>
        );
    }

    return (
        <div className="book-details-container">
            <button
                className="back-button"
                onClick={() => navigate("/catalogue")}
            >
                ← Back to Catalogue
            </button>

            <div className="book-details-card">
                <div className="book-details-cover">
                    {book.coverImage ? (
                        <img src={book.coverImage} alt={book.title} />
                    ) : (
                        <div className="cover-placeholder">📖</div>
                    )}
                </div>

                <div className="book-details-content">
                    <span className="details-label">BOOK DETAILS</span>

                    <span className="details-genre">{book.genre}</span>

                    <h1>{book.title}</h1>
                    <p className="details-author">by {book.author}</p>

                    <div className="details-divider"></div>

                    <h3>About This Book</h3>
                    <p className="details-premise">{book.premise}</p>

                    <h3>Full Description</h3>
                    <p className="details-description">
                        {book.fullDescription || "No description available."}
                    </p>

                    <div className="book-metadata">
                        <div>
                            <span>Published Year</span>
                            <strong>{book.publishedYear || "N/A"}</strong>
                        </div>

                        <div>
                            <span>Language</span>
                            <strong>{book.language || "N/A"}</strong>
                        </div>

                        <div>
                            <span>Publisher</span>
                            <strong>{book.publisher || "N/A"}</strong>
                        </div>

                        <div>
                            <span>ISBN</span>
                            <strong>{book.isbn || "N/A"}</strong>
                        </div>

                        <div>
                            <span>Pages</span>
                            <strong>{book.pages || "N/A"}</strong>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BookDetails;