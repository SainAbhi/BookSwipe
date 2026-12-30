
import "./BookCard.css";

function BookCard({ book, onLike, onPass, disabled }) {
    return (
        <div className="book-card">

            <div className="book-card-content">

                <span className="book-card-label">
                    YOUR NEXT DISCOVERY
                </span>

                <div className="book-card-icon">
                    <span>📖</span>
                </div>

                <span className="book-card-genre">
                    {book.genre}
                </span>

                <h1>{book.title}</h1>

                <div className="book-card-divider"></div>

                <p className="book-card-premise">
                    {book.premise}
                </p>

                <p className="book-card-hint">
                    Discover the story before judging the cover.
                </p>

            </div>

            <div className="book-actions">

                <button
                    className="pass-button"
                    onClick={() => onPass(book)}
                    disabled={disabled}
                >
                    <span>✕</span> Pass
                </button>

                <button
                    className="like-button"
                    onClick={() => onLike(book)}
                    disabled={disabled}
                >
                    <span>♥</span> Like
                </button>

            </div>

            {disabled && (
                <p className="swipe-loading">
                    Saving your swipe...
                </p>
            )}

        </div>
    );
}

export default BookCard;
