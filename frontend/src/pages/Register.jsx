import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../api";

function Register() {
const [username, setUsername] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");

const navigate = useNavigate();

const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous errors
    try {
        await api.post("/register/", { username, email, password });
        navigate("/login");
    } catch (err) {
        console.error(err);
        setError('Registration failed. That username or email may already be taken.')
    }
};
    return (
        <div className="auth-page">
            <h1>Register</h1>
            {error && <p role="alert">{error}</p>}
            <form className="note-form" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="username">Username:</label>
                    <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button className="button button-primary" type="submit">Create Account</button>
            </form>
        </div>
    );
}

export default Register;