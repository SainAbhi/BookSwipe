import { Routes, Route } from "react-router";
import { useState } from "react";
import Navbar from "./components/Navbar";
import BookDetails from "./pages/BookDetails";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Readlist from "./pages/Readlist";
import AuthorLayout from "./pages/author/AuthorLayout";
import DashboardHome from "./pages/author/DashboardHome";
import MyBooks from "./pages/author/MyBooks";
import AddBook from "./pages/author/AddBook";
import NotFound from "./pages/NotFound";

function App() {
    const [likedBooks, setLikedBooks] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    return (
        <>
            <Navbar />

            <Routes>
                {/* <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/readlist" element={<Readlist />} />
                <Route
                    path="/books/:id"
                    element={<BookDetails />}
                />
                <Route path="/author" element={<AuthorLayout />}>
                    <Route index element={<DashboardHome />} />
                    <Route path="books" element={<MyBooks />} />
                    <Route path="add-book" element={<AddBook />} />
                </Route>
                <Route path="*" element={<NotFound />} /> */}
                <Route
                    path="/"
                    element={
                        <Home
                            likedBooks={likedBooks}
                            setLikedBooks={setLikedBooks}
                            currentIndex={currentIndex}
                            setCurrentIndex={setCurrentIndex}
                        />
                    }
                />
                <Route
                    path="/readlist"
                    element={<Readlist likedBooks={likedBooks} />}
                />
            </Routes>
        </>
    );
}

export default App;