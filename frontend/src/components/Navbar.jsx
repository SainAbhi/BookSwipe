
import { NavLink, useNavigate } from "react-router";
import "./Navbar.css";

function Navbar() {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    function handleLogout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    }

    return (
        <nav className="navbar">

            <h2>BookSwipe</h2>

            <div className="nav-links">

                {token && (
                    <>
                        <NavLink to="/">Home</NavLink>
                        <NavLink to="/readlist">Readlist</NavLink>

                        <button onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                )}

                {!token && (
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
