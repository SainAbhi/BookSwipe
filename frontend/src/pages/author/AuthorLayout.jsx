
import { Outlet, NavLink } from "react-router";
import "./AuthorLayout.css";

function AuthorLayout() {
    return (
        <div className="author-layout">

            <div className="author-layout-header">
                <h1>Author Dashboard</h1>
                <p>Manage your books and submissions.</p>
            </div>

            <nav className="author-nav">
                <NavLink
                    to="/author"
                    end
                    className={({ isActive }) =>
                        isActive ? "author-nav-link active" : "author-nav-link"
                    }
                >
                    Overview
                </NavLink>

                <NavLink
                    to="/author/books"
                    className={({ isActive }) =>
                        isActive ? "author-nav-link active" : "author-nav-link"
                    }
                >
                    My Books
                </NavLink>

                <NavLink
                    to="/author/add-book"
                    className={({ isActive }) =>
                        isActive ? "author-nav-link active" : "author-nav-link"
                    }
                >
                    Add Book
                </NavLink>
            </nav>

            <div className="author-layout-content">
                <Outlet />
            </div>

        </div>
    );
}

export default AuthorLayout;
