import "./BookCard.css";

function BookCard({ book, onLike, onPass }) {

    return (
        <div className="book-card">

            <h1>{book.title}</h1>
            
            <h2>{book.genre}</h2>

            <p>{book.premise}</p>

            <div className="book-actions">

                <button onClick={() => onPass(book)}>
                    Pass
                </button>

                <button onClick={() => onLike(book)}>
                    Like
                </button>

            </div>

        </div>
    );

}

export default BookCard;
