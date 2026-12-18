import { NavLink } from "react-router";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <h2>BookSwipe</h2>

      <div className="nav-links">

        <NavLink to="/">Home</NavLink>

        <NavLink to="/readlist">Readlist</NavLink>

        <NavLink to="/register">Register</NavLink>

        <NavLink to="/login">Login</NavLink>

      </div>

    </nav>
  );
}

export default Navbar;