import { useNavigate } from "react-router";

function Login() {

    const navigate = useNavigate();

    function handleLogin() {

        // Suppose login is successful

        alert("Login successful!");

        navigate("/");
    }

    return (
        <div>
            <h1>Login to BookSwipe</h1>

            <button onClick={handleLogin}>
                Login
            </button>
        </div>
    );
}

export default Login;