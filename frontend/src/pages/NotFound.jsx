
import { Link } from "react-router";
import "./NotFound.css";

function NotFound() {
    return (
        <div className="not-found">
            <div className="not-found-content">
                <span className="not-found-label">OOPS! WRONG PAGE</span>

                <h1>404</h1>

                <h2>Looks like this page is missing.</h2>

                <p>
                    The page you're looking for doesn't exist or may
                    have been moved. Don't worry, there's always
                    another book to discover!
                </p>

                <Link to="/" className="not-found-button">
                    Back to Home
                </Link>
            </div>
        </div>
    );
}

export default NotFound;
