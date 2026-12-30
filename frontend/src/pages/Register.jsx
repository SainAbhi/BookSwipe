
import { useState } from "react";
import { useNavigate } from "react-router";
import { registerUser } from "../services/userService";
import "./Register.css";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "READER"
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData(previousData => ({
            ...previousData,
            [name]: value
        }));
    }

    async function handleRegister(event) {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await registerUser(formData);

            alert(
                `Welcome ${response.data.name}! Registration successful as ${response.data.role}.`
            );

            navigate("/login");
        } catch (err) {
            setError(
                err.response?.data?.error ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="register-container">

            <div className="register-card">

                <div className="register-heading">
                    <span className="register-eyebrow">
                        YOUR NEXT CHAPTER STARTS HERE
                    </span>

                    <h1>Create Account</h1>

                    <p>
                        Join BookSwipe and discover your next favourite book.
                    </p>
                </div>

                <form onSubmit={handleRegister}>

                    <div className="register-field">
                        <label htmlFor="name">Full Name</label>
                        <input
                            id="name"
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="register-field">
                        <label htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="register-field">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            placeholder="Minimum 8 characters"
                            value={formData.password}
                            onChange={handleChange}
                            minLength={8}
                            required
                        />
                    </div>

                    <div className="register-field">
                        <label htmlFor="role">I want to join as</label>
                        <select
                            id="role"
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                        >
                            <option value="READER">Reader</option>
                            <option value="AUTHOR">Author</option>
                        </select>
                    </div>

                    {error && (
                        <p className="register-error">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="register-button"
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                </form>

                <p className="register-login">
                    Already have an account?{" "}
                    <span onClick={() => navigate("/login")}>
                        Login
                    </span>
                </p>

            </div>

        </div>
    );
}

export default Register;
