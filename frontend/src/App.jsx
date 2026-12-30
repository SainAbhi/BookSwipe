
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

import ProtectedRoute from "./components/ProtectedRoute";
import AdminDashboard from "./pages/admin/AdminDashboard";

function App() {

    return (
        <>
            <Navbar />

            <Routes>
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute allowedRoles={["ADMIN"]}>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <Home />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/readlist"
                    element={
                        <ProtectedRoute>
                            <Readlist />
                        </ProtectedRoute>
                    }
                />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route
                    path="/books/:id"
                    element={
                        <ProtectedRoute>
                            <BookDetails />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/catalogue"
                    element={
                        <ProtectedRoute>
                            <BookCatalogue />
                        </ProtectedRoute>
                    }
                />


                <Route
                    path="/author"
                    element={
                        <ProtectedRoute allowedRoles={["AUTHOR", "ADMIN"]}>
                            <AuthorLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route index element={<DashboardHome />} />
                    <Route path="books" element={<MyBooks />} />
                    <Route path="add-book" element={<AddBook />} />
                </Route>

                <Route path="*" element={<NotFound />} />

            </Routes>
        </>
    );
}

export default App;
