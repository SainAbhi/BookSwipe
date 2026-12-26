
import { Routes, Route } from "react-router";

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

import BookCatalogue from "./pages/BookCatalogue";
import NotFound from "./pages/NotFound";

function App() {

    // Temporary test user.
    // Later, authentication will provide the actual user ID.
    const userId = 1;

    return (
        <>
            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<Home userId={userId} />}
                />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route
                    path="/readlist"
                    element={<Readlist userId={userId} />}
                />

                <Route
                    path="/books/:id"
                    element={<BookDetails />}
                />

                <Route path="/author" element={<AuthorLayout />}>

                    <Route index element={<DashboardHome />} />

                    <Route path="books" element={<MyBooks />} />

                    <Route path="add-book" element={<AddBook />} />

                </Route>

                <Route path="/catalogue" element={<BookCatalogue />} />

                <Route path="*" element={<NotFound />} />

            </Routes>
        </>
    );
}

export default App;
