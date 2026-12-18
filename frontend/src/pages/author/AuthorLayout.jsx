import { Outlet, NavLink } from "react-router";

function AuthorLayout() {

    return (
        <div>

            <h1>Author Dashboard</h1>

            <nav>
                <NavLink to="/author">Overview</NavLink><br />

                <NavLink to="/author/books">My Books</NavLink><br />

                <NavLink to="/author/add-book">Add Book</NavLink><br />
            </nav>

            <hr />

            <Outlet />

        </div>
    );
}

export default AuthorLayout;