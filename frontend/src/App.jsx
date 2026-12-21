// import { Routes, Route } from "react-router";
// import { useState } from "react";
// import Navbar from "./components/Navbar";
// import BookDetails from "./pages/BookDetails";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Readlist from "./pages/Readlist";
// import AuthorLayout from "./pages/author/AuthorLayout";
// import DashboardHome from "./pages/author/DashboardHome";
// import MyBooks from "./pages/author/MyBooks";
// import AddBook from "./pages/author/AddBook";
// import NotFound from "./pages/NotFound";

// function App() {
//     const [likedBooks, setLikedBooks] = useState([]);
//     const [currentIndex, setCurrentIndex] = useState(0);
//     return (
//         <>
//             <Navbar />

//             <Routes>
//                 {/* <Route path="/" element={<Home />} />
//                 <Route path="/login" element={<Login />} />
//                 <Route path="/register" element={<Register />} />
//                 <Route path="/readlist" element={<Readlist />} />
//                 <Route
//                     path="/books/:id"
//                     element={<BookDetails />}
//                 />
//                 <Route path="/author" element={<AuthorLayout />}>
//                     <Route index element={<DashboardHome />} />
//                     <Route path="books" element={<MyBooks />} />
//                     <Route path="add-book" element={<AddBook />} />
//                 </Route>
//                 <Route path="*" element={<NotFound />} /> */}
//                 <Route
//                     path="/"
//                     element={
//                         <Home
//                             likedBooks={likedBooks}
//                             setLikedBooks={setLikedBooks}
//                             currentIndex={currentIndex}
//                             setCurrentIndex={setCurrentIndex}
//                         />
//                     }
//                 />
//                 <Route
//                     path="/readlist"
//                     element={<Readlist likedBooks={likedBooks} />}
//                 />
//             </Routes>
//         </>
//     );
// }

// export default App;

import { useState, useEffect } from "react";

function App() {

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        fetch("http://localhost:8080/api/books")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to fetch books");
                }

                return response.json();
            })
            .then(data => {
                setBooks(data);
            })
            .catch(error => {
                setError(error.message);
            })
            .finally(() => {
                setLoading(false);
            });

    }, []);

    return (
        <div>
            <h1>BookSwipe</h1>

            <h2>Available Books</h2>

            {loading && <p>Loading books...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && books.length === 0 && (
                <p>No books available.</p>
            )}

            {!loading && !error && books.map(book => (
                <div key={book.id}>
                    <h3>{book.title}</h3>
                    <p>Author: {book.author}</p>
                    <p>Genre: {book.genre}</p>
                    <p>Premise: {book.premise}</p>
                    <hr />
                </div>
            ))}

        </div>
    );
}

export default App;

