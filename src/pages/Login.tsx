import { useState, type FormEvent } from "react";
import "./Login.css";

interface LoginProps {
    onLogin: () => void;
}

const Login = ({ onLogin }: LoginProps) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        // Check credentials (admin / admin123)
        if (username === "admin" && password === "admin123") {
            // Generate a fake JWT token and store in localStorage
            const fakeToken = "fake-jwt-token";
            localStorage.setItem("token", fakeToken);

            setErrorMessage("");
            onLogin();
        } else {
            setErrorMessage("Invalid username or password. (Use admin / admin123)");
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <span className="login-brand-icon" aria-hidden="true">🚀</span>
                <h1 className="login-title">Star Wars Archive</h1>
                <p className="login-subtitle">Sign in to access the galactic SaaS directory</p>

                {errorMessage && (
                    <div className="login-error" role="alert">
                        <span>⚠️</span>
                        <span>{errorMessage}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            id="username"
                            type="text"
                            placeholder="admin"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            autoComplete="username"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            placeholder="admin123"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            autoComplete="current-password"
                        />
                    </div>

                    <button type="submit" className="login-button">
                        Sign In →
                    </button>
                </form>

                <div className="login-hint">
                    <p><strong>Demo Credentials:</strong></p>
                    <p>Username: <code>admin</code> &nbsp;|&nbsp; Password: <code>admin123</code></p>
                </div>
            </div>
        </div>
    );
};

export default Login;
