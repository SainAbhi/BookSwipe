
import { useState } from "react";
import BookCard from "../components/BookCard";
import Books from "../data/books";

function Home({
    likedBooks,
    setLikedBooks,
    currentIndex,
    setCurrentIndex
}) {

    function handleLike(book) {
        setLikedBooks((previousBooks) => [...previousBooks, book]);
        setCurrentIndex((previousIndex) => previousIndex + 1);
    }

    function handlePass() {
        setCurrentIndex(currentIndex + 1);
    }

    return (
        <div>
            {/* <h3>Welcome to BookSwipe</h3> */}

            {currentIndex < Books.length ? (
                <BookCard
                    book={Books[currentIndex]}
                    onLike={handleLike}
                    onPass={handlePass}
                />
            ) : (
                <h2>No more books available!</h2>
            )}
        </div>
    );
}

export default Home;
