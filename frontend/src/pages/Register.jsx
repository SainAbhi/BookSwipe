import { useState } from "react";
import { useNavigate } from "react-router";
import { registerUser } from "../services/userService";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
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

            alert(`Welcome ${response.data.name}! Registration successful.`);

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
        <div>
            <h1>Create Account</h1>

            <form onSubmit={handleRegister}>

                <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Password (minimum 8 characters)"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={8}
                    required
                />

                <br /><br />

                <button type="submit" disabled={loading}>
                    {loading ? "Registering..." : "Register"}
                </button>

            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}

export default Register;