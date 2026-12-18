import { useParams } from "react-router";
import Books from "../data/books";

function BookDetails() {

    const { id } = useParams();

    const book = Books.find(
        (item) => item.id === Number(id)
    );

    if (!book) {
        return <h2>Book not found!</h2>;
    }

    return (
        <div>
            <h1>{book.title}</h1>
            <p>Author: {book.author}</p>
        </div>
    );
}

export default BookDetails;