
import { useState, useEffect } from "react";
import { getUserSwipes } from "../services/swipeService";

function Readlist({ userId }) {

    const [likedBooks, setLikedBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function loadReadlist() {

            try {

                const response = await getUserSwipes(userId);

                const liked = response.data.filter(
                    (swipe) => swipe.action === "LIKE"
                );

                setLikedBooks(liked);

            } catch (err) {

                console.error("Error loading readlist:", err);

                setError("Unable to load your readlist.");

            } finally {

                setLoading(false);

            }
        }

        loadReadlist();

    }, [userId]);

    if (loading) {
        return <h2>Loading your readlist...</h2>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>

            <h1>My Readlist</h1>

            {likedBooks.length > 0 ? (

                likedBooks.map((swipe) => (

                    <div key={swipe.id}>

                        <h3>{swipe.title}</h3>

                        <p>Author: {swipe.author}</p>

                        <p>Genre: {swipe.genre}</p>

                        <p>{swipe.premise}</p>

                    </div>

                ))

            ) : (

                <p>Your readlist is empty.</p>

            )}

        </div>
    );
}

export default Readlist;
