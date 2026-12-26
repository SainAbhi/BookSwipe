
import { useState, useEffect } from "react";

import BookCard from "../components/BookCard";

import { getAllBooks } from "../services/bookService";

import {
    createSwipe,
    getUserSwipes
} from "../services/swipeService";

import shuffleBooks from "../utils/shuffleBooks";

function Home({ userId }) {

    const [books, setBooks] = useState([]);
    const [swipes, setSwipes] = useState([]);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [error, setError] = useState("");

    // Fetch books and previous swipes
    useEffect(() => {

        async function loadData() {

            try {

                const [booksResponse, swipesResponse] =
                    await Promise.all([
                        getAllBooks(),
                        getUserSwipes(userId)
                    ]);

                // Only show verified books
                const verifiedBooks = booksResponse.data.filter(
                    (book) =>
                        book.verificationStatus === "VERIFIED"
                );

                setBooks(shuffleBooks(verifiedBooks));

                setSwipes(swipesResponse.data);

            } catch (err) {

                console.error("Error loading data:", err);

                setError("Unable to load books. Please try again.");

            } finally {

                setLoading(false);

            }
        }

        loadData();

    }, [userId]);

    // Find books that have not been swiped on
    const unseenBooks = books.filter(
        (book) =>
            !swipes.some(
                (swipe) => swipe.bookId === book.id
            )
    );

    // Save LIKE or PASS
    async function handleSwipe(book, action) {

        if (submitting) {
            return;
        }

        setSubmitting(true);
        setError("");

        try {

            await createSwipe(userId, book.id, action);

            // Update local state after successful database save
            setSwipes((previousSwipes) => [
                ...previousSwipes,
                {
                    bookId: book.id,
                    action: action
                }
            ]);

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
        return <h2>Loading books...</h2>;
    }

    if (error && books.length === 0) {
        return <h2>{error}</h2>;
    }

    return (
        <div>

            {error && <p>{error}</p>}

            {unseenBooks.length > 0 ? (

                <BookCard
                    book={unseenBooks[0]}
                    onLike={(book) => handleSwipe(book, "LIKE")}
                    onPass={(book) => handleSwipe(book, "PASS")}
                    disabled={submitting}
                />

            ) : (

                <h2>No more books available!</h2>

            )}

        </div>
    );
}

export default Home;
