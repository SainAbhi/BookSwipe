
import "./BookCard.css";

function BookCard({ book, onLike, onPass, disabled }) {

    return (
        <div className="book-card">

            <h1>{book.title}</h1>

            <h2>{book.genre}</h2>

            <p>{book.premise}</p>

            <div className="book-actions">

                <button
                    onClick={() => onPass(book)}
                    disabled={disabled}
                >
                    Pass
                </button>

                <button
                    onClick={() => onLike(book)}
                    disabled={disabled}
                >
                    Like
                </button>

            </div>

            {disabled && <p>Saving your swipe...</p>}

        </div>
    );
}

export default BookCard;
