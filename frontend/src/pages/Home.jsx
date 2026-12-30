
import { useState, useEffect } from "react";
import BookCard from "../components/BookCard";
import { getAllBooks } from "../services/bookService";
import { createSwipe } from "../services/swipeService";
import shuffleBooks from "../utils/shuffleBooks";
import "./Home.css";

function Home() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadBooks() {
            try {
                const response = await getAllBooks();

                const verifiedBooks = response.data.filter(
                    book => book.verificationStatus === "VERIFIED"
                );

                setBooks(shuffleBooks(verifiedBooks));

            } catch (err) {
                console.error("Error loading books:", err);
                setError("Unable to load books. Please try again.");
            } finally {
                setLoading(false);
            }
        }

        loadBooks();
    }, []);

    async function handleSwipe(book, action) {
        if (submitting) return;

        setSubmitting(true);
        setError("");

        try {
            await createSwipe(book.id, action);

            // Remove the successfully swiped book from the current session.
            setBooks(previousBooks =>
                previousBooks.filter(item => item.id !== book.id)
            );

        } catch (err) {
            console.error("Error saving swipe:", err);

            setError(
                err.response?.data?.error ||
                "Unable to save your swipe. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) {
        return (
            <div className="home-message">
                <h2>Finding your next favourite book...</h2>
            </div>
        );
    }

    return (
        <main className="home-container">

            <section className="home-heading">
                <span className="home-eyebrow">
                    DISCOVER YOUR NEXT STORY
                </span>

                <h1>Find Your Next Favourite Book</h1>

                <p>
                    Don't judge a book by its cover.
                    Discover its story first.
                </p>
            </section>

            {error && (
                <p className="home-error">{error}</p>
            )}

            {books.length > 0 ? (
                <BookCard
                    book={books[0]}
                    onLike={book => handleSwipe(book, "LIKE")}
                    onPass={book => handleSwipe(book, "PASS")}
                    disabled={submitting}
                />
            ) : (
                <div className="home-empty">
                    <span>📚</span>
                    <h2>You've reached the end!</h2>
                    <p>
                        There are no more books to discover right now.
                        Come back later for more stories.
                    </p>
                </div>
            )}

            <p className="home-footer">
                Every book has a story. Find the one that speaks to you.
            </p>

        </main>
    );
}

export default Home;
