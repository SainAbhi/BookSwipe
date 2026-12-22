
import { useState } from "react";
import BookForm from "../../components/BookForm";
import { addBook } from "../../services/bookService";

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
        <div>
            <h2>Add a New Book</h2>

            {message && <p>{message}</p>}

            {error && <p>{error}</p>}

            <BookForm
                onSubmit={handleAddBook}
                submitting={submitting}
            />
        </div>
    );
}

export default AddBook;
