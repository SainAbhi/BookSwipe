import { useNavigate } from "react-router";
import "./AuthorDashboard.css";

function DashboardHome() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    return (
        <div className="author-dashboard">
            <div className="dashboard-welcome">
                <span className="dashboard-label">AUTHOR WORKSPACE</span>

                <h1>Welcome, {user.name || "Author"}!</h1>

                <p>
                    Manage your books, submit new stories, and share your
                    creativity with BookSwipe readers.
                </p>

                <button onClick={() => navigate("/author/add-book")}>
                    + Submit a New Book
                </button>
            </div>

            <div className="dashboard-section">
                <h2>Your Workspace</h2>

                <div className="dashboard-cards">
                    <div className="dashboard-card">
                        <div className="dashboard-icon">📚</div>
                        <h3>My Books</h3>
                        <p>View and manage the books you've submitted.</p>
                        <button onClick={() => navigate("/author/books")}>
                            View My Books →
                        </button>
                    </div>

                    <div className="dashboard-card">
                        <div className="dashboard-icon">✍️</div>
                        <h3>Submit a Book</h3>
                        <p>Introduce your next story to BookSwipe readers.</p>
                        <button onClick={() => navigate("/author/add-book")}>
                            Add New Book →
                        </button>
                    </div>
                </div>
            </div>

            <div className="dashboard-note">
                <h3>How Book Submission Works</h3>
                <p>
                    Every submitted book starts with PENDING status. Once
                    an administrator reviews and verifies it, the book
                    becomes available for readers to discover.
                </p>
            </div>
        </div>
    );
}

export default DashboardHome;