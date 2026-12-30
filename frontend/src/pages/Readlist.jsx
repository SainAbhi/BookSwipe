import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
    getUserSwipes,
    removeLike
} from "../services/swipeService";
import "./Readlist.css";

function Readlist() {
    const navigate = useNavigate();

    const [likedBooks, setLikedBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [removingId, setRemovingId] = useState(null);

    useEffect(() => {
        async function loadReadlist() {
            try {
                const response = await getUserSwipes();

                const liked = response.data.filter(
                    swipe => swipe.action === "LIKE"
                );

                setLikedBooks(liked);
            } catch (err) {
                console.error(err);
                setError("Unable to load your readlist.");
            } finally {
                setLoading(false);
            }
        }

        loadReadlist();
    }, []);

    async function handleRemove(bookId) {
        if (removingId !== null) return;

        setRemovingId(bookId);

        try {
            await removeLike(bookId);

            setLikedBooks(previousBooks =>
                previousBooks.filter(
                    book => book.bookId !== bookId
                )
            );
        } catch (err) {
            console.error(err);
            setError("Unable to remove this book. Please try again.");
        } finally {
            setRemovingId(null);
        }
    }

    if (loading) {
        return (
            <div className="readlist-message">
                <h2>Loading your readlist...</h2>
            </div>
        );
    }

    if (error && likedBooks.length === 0) {
        return (
            <div className="readlist-message">
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className="readlist-container">
            <div className="readlist-header">
                <span className="readlist-label">YOUR PERSONAL COLLECTION</span>
                <h1>My Readlist</h1>
                <p>
                    Every book you liked, collected in one place.
                    Your next great read might be waiting here.
                </p>
            </div>

            <div className="readlist-count">
                Books in your readlist: <strong>{likedBooks.length}</strong>
            </div>

            {error && (
                <div className="readlist-error">{error}</div>
            )}

            {likedBooks.length > 0 ? (
                <div className="readlist-grid">
                    {likedBooks.map(swipe => (
                        <div className="readlist-card" key={swipe.id}>
                            <div className="readlist-card-cover">
                                {swipe.coverImage ? (
                                    <img
                                        src={swipe.coverImage}
                                        alt={swipe.title}
                                    />
                                ) : (
                                    <span>📖</span>
                                )}
                            </div>

                            <div className="readlist-card-content">
                                <span className="readlist-genre">
                                    {swipe.genre}
                                </span>

                                <h3>{swipe.title}</h3>

                                <p className="readlist-author">
                                    by {swipe.author}
                                </p>

                                <p className="readlist-premise">
                                    {swipe.premise}
                                </p>

                                <button
                                    className="readlist-details-button"
                                    onClick={() =>
                                        navigate(`/books/${swipe.bookId}`)
                                    }
                                >
                                    View Details
                                </button>

                                <button
                                    className="readlist-remove-button"
                                    disabled={removingId !== null}
                                    onClick={() => handleRemove(swipe.bookId)}
                                >
                                    {removingId === swipe.bookId
                                        ? "Removing..."
                                        : "♥ Remove from Readlist"}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="readlist-empty">
                    <div>📚</div>
                    <h2>Your Readlist Is Empty</h2>
                    <p>
                        Explore books and like the ones that catch your
                        interest. They'll appear here.
                    </p>

                    <button onClick={() => navigate("/")}>
                        Discover Books
                    </button>
                </div>
            )}
        </div>
    );
}

export default Readlist;