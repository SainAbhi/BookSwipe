
import { NavLink, useNavigate } from "react-router";
import "./Navbar.css";

function Navbar() {
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    let user = null;

    try {
        user = JSON.parse(localStorage.getItem("user") || "null");
    } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
    }

    const isAuthenticated = Boolean(token && user?.role);
    const role = user?.role;

    function handleLogout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login", { replace: true });
    }

    return (
        <nav className="navbar">

            <NavLink to="/" className="navbar-brand">
                <img src="/logo.png" alt="BookSwipe Logo" />
                <span>BookSwipe</span>
            </NavLink>

            <div className="nav-links">

                {isAuthenticated ? (
                    <>
                        <NavLink to="/">Home</NavLink>

                        <NavLink to="/catalogue">Catalogue</NavLink>

                        {role === "READER" && (
                            <NavLink to="/readlist">Readlist</NavLink>
                        )}

                        {role === "AUTHOR" && (
                            <NavLink to="/author">Author Dashboard</NavLink>
                        )}

                        {role === "ADMIN" && (
                            <NavLink to="/admin">Admin Dashboard</NavLink>
                        )}

                        <button onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <NavLink to="/register">Register</NavLink>
                        <NavLink to="/login">Login</NavLink>
                    </>
                )}

            </div>

        </nav>
    );
}

export default Navbar;
