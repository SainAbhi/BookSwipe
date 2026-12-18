function Readlist({ likedBooks }) {
    return (
        <div>
            <h1>My Readlist</h1>

            {likedBooks.length > 0 ? (
                likedBooks.map((book) => (
                    <div key={book.id}>
                        <h3>{book.title}</h3>
                        <p>Author: {book.author}</p>
                        <p>Genre: {book.genre}</p>
                        <p>{book.fullDescription}</p>
                    </div>
                ))
            ) : (
                <p>Your readlist is empty.</p>
            )}
        </div>
    );
}

export default Readlist;