
import { useState, useEffect } from "react";
import { getCatalogueBooks } from "../services/bookService";
import { useNavigate } from "react-router";
import "./BookCatalogue.css";

function BookCatalogue() {
    const navigate = useNavigate();

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Initial data loading
    useEffect(() => {
        let ignore = false;

        async function loadBooks() {
            try {
                const response = await getCatalogueBooks();

                if (!ignore) {
                    setBooks(response.data);
                }
            } catch (err) {
                console.error("Error fetching catalogue:", err);

                if (!ignore) {
                    setError("Unable to load books. Please try again.");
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

    // Refresh button
    async function fetchBooks() {
        setLoading(true);
        setError("");

        try {
            const response = await getCatalogueBooks();
            setBooks(response.data);
        } catch (err) {
            console.error("Error fetching catalogue:", err);
            setError("Unable to load books. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="catalogue-container">

            <section className="catalogue-heading">
                <span>EXPLORE THE COLLECTION</span>
                <h1>Book Catalogue</h1>
                <p>
                    Explore stories, discover authors and find your next read.
                </p>
            </section>

            <div className="catalogue-toolbar">
                <p>{books.length} verified books</p>

                <button
                    onClick={fetchBooks}
                    disabled={loading}
                >
                    {loading ? "Refreshing..." : "Refresh Books"}
                </button>
            </div>

            {loading ? (
                <p className="catalogue-message">
                    Loading your library...
                </p>
            ) : error ? (
                <p className="catalogue-error">{error}</p>
            ) : books.length === 0 ? (
                <div className="catalogue-empty">
                    <span>📚</span>
                    <h2>No books available yet</h2>
                    <p>Check back later for new discoveries.</p>
                </div>
            ) : (
                <div className="catalogue-grid">
                    {books.map(book => (
                        <article
                            className="catalogue-card"
                            key={book.id}
                        >
                            <div className="catalogue-cover">
                                {book.coverImage ? (
                                    <img
                                        src={book.coverImage}
                                        alt={book.title}
                                    />
                                ) : (
                                    <span>📖</span>
                                )}
                            </div>

                            <div className="catalogue-card-content">
                                <span className="catalogue-genre">
                                    {book.genre}
                                </span>

                                <h2>{book.title}</h2>

                                <p className="catalogue-author">
                                    By {book.author}
                                </p>

                                <button
                                    onClick={() =>
                                        navigate(`/books/${book.id}`)
                                    }
                                >
                                    View Details
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}

        </main>
    );
}

export default BookCatalogue;
