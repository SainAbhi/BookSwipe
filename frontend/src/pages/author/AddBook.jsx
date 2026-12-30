import { useState } from "react";
import BookForm from "../../components/BookForm";
import { addBook } from "../../services/bookService";
import "./AddBook.css";

function AddBook() {
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    async function handleAddBook(bookData) {
        setSubmitting(true);
        setMessage("");
        setError("");

        try {
            const response = await addBook(bookData);
            const savedBook = response.data;

            setMessage(
                `Book submitted successfully! Your book ID is ${savedBook.id}. Status: ${savedBook.verificationStatus}`
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Book submission failed."
            );
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="add-book-container">
            <div className="add-book-header">
                <span className="add-book-label">AUTHOR WORKSPACE</span>
                <h1>Submit a New Book</h1>
                <p>
                    Share your story with the BookSwipe community.
                    Every great discovery begins with a book.
                </p>
            </div>

            {message && (
                <div className="add-book-success">
                    <span>✓</span>
                    <p>{message}</p>
                </div>
            )}

            {error && (
                <div className="add-book-error">
                    {error}
                </div>
            )}

            <div className="add-book-form-card">
                <div className="add-book-form-heading">
                    <h2>Book Information</h2>
                    <p>Fill in the details below to submit your book.</p>
                </div>

                <BookForm
                    onSubmit={handleAddBook}
                    submitting={submitting}
                />
            </div>

            <div className="submission-info">
                <h3>What happens next?</h3>
                <p>
                    Your submission will initially have PENDING status.
                    An administrator will review the book before it
                    becomes available for readers.
                </p>
            </div>
        </div>
    );
}

export default AddBook;