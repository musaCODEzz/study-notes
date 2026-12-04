import { useState } from 'react';
import { useNavigate } from 'react-router';
import api from '../api';
    

function Login({ setUser}) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const response = await api.post("/token/", { username, password });
            localStorage.setItem("access", response.data.access);
            localStorage.setItem("refresh", response.data.refresh);
            localStorage.setItem("username", username);
            setUser(username);
            navigate("/");
        } catch (err) {
            console.error(err);
            setError("Invalid username or password.");
        }
    };

    return (
        <div className="auth-page">
            <h1>Login</h1>
            {error && <p role="alert">{error}</p>}
            <form className="note-form" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="username">Username:</label>
                    <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        autoComplete="username"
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
                        autoComplete="current-password"
                        required
                    />
                </div>
                <button className="button button-primary" type="submit">Sign In</button>
            </form>
        </div>
    )
}

export default Login;