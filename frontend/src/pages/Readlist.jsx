
import { useState, useEffect } from "react";

import {
    getUserSwipes,
    removeLike
} from "../services/swipeService";

function Readlist() {

    const [likedBooks, setLikedBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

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

        try {

            await removeLike(bookId);

            setLikedBooks(previousBooks =>
                previousBooks.filter(
                    book => book.bookId !== bookId
                )
            );

        } catch (err) {

            console.error(err);
            setError("Unable to remove this book.");

        }
    }

    if (loading) return <h2>Loading your readlist...</h2>;

    if (error && likedBooks.length === 0) {
        return <p>{error}</p>;
    }

    return (
        <div>

            <h1>My Readlist</h1>

            {error && <p>{error}</p>}

            {likedBooks.length > 0 ? (

                likedBooks.map(swipe => (

                    <div key={swipe.id}>

                        <h3>{swipe.title}</h3>

                        <p>Author: {swipe.author}</p>

                        <p>Genre: {swipe.genre}</p>

                        <p>{swipe.premise}</p>

                        <button
                            onClick={() => handleRemove(swipe.bookId)}
                        >
                            Remove from Readlist
                        </button>

                        <hr />

                    </div>

                ))

            ) : (

                <p>Your readlist is empty.</p>

            )}

        </div>
    );
}

export default Readlist;
