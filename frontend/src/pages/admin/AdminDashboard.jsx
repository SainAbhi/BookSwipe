
import { useEffect, useState } from "react";
import {
    getPendingBooks,
    approveBook,
    rejectBook
} from "../../services/adminService";

function AdminDashboard() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function fetchBooks() {
        try {
            const response = await getPendingBooks();
            setBooks(response.data);
        } catch (err) {
            setError("Unable to load pending books.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchBooks();
    }, []);

    async function handleVerification(id, status) {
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
            alert("Unable to update book status.");
        }
    }

    if (loading) return <p>Loading pending books...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h1>Admin Dashboard</h1>

            {books.length === 0 ? (
                <p>No pending books.</p>
            ) : (
                books.map(book => (
                    <div key={book.id}>
                        <h3>{book.title}</h3>
                        <p>Author: {book.author}</p>
                        <p>Genre: {book.genre}</p>
                        <p>{book.premise}</p>

                        <button
                            onClick={() =>
                                handleVerification(book.id, "VERIFIED")
                            }
                        >
                            Approve
                        </button>

                        <button
                            onClick={() =>
                                handleVerification(book.id, "REJECTED")
                            }
                        >
                            Reject
                        </button>

                        <hr />
                    </div>
                ))
            )}
        </div>
    );
}

export default AdminDashboard;
