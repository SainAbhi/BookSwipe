
import { useEffect, useState } from "react";
import { getMyBooks, deleteBook } from "../../services/bookService";

function MyBooks() {

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function fetchBooks() {
        try {
            const response = await getMyBooks();
            setBooks(response.data);
        } catch (err) {
            setError("Unable to load your books.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchBooks();
    }, []);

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
            alert("Unable to delete book.");
        }
    }

    if (loading) return <p>Loading your books...</p>;

    if (error) return <p>{error}</p>;

    return (
        <div>
            <h2>My Books</h2>

            {books.length === 0 ? (
                <p>You haven't submitted any books yet.</p>
            ) : (

                books.map(book => (

                    <div key={book.id}>

                        <h3>{book.title}</h3>

                        <p>Author: {book.author}</p>

                        <p>Genre: {book.genre}</p>

                        <p>
                            Status: {book.verificationStatus}
                        </p>

                        <button onClick={() => handleDelete(book.id)}>
                            Delete
                        </button>

                        <hr />

                    </div>

                ))
            )}
        </div>
    );
}

export default MyBooks;
