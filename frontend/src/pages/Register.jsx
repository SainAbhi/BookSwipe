import { useNavigate } from "react-router";

function Register() {

    const navigate = useNavigate();

    function handleRegister() {

        alert("Registration successful!");

        navigate("/login");
    }

    return (
        <div>
            <h1>Create Account</h1>

            <button onClick={handleRegister}>
                Register
            </button>
        </div>
    );
}

export default Register;