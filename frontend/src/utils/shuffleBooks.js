function shuffleBooks(books) {
    const shuffledBooks = [...books];

    for (let i = shuffledBooks.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));

        [shuffledBooks[i], shuffledBooks[randomIndex]] = [
            shuffledBooks[randomIndex],
            shuffledBooks[i]
        ];
    }

    return shuffledBooks;
}

export default shuffleBooks;
