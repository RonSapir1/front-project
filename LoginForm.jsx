import React, { useState } from 'react';
import './LoginForm.css';

const LoginForm = ({ onLoginSuccess, onNavigateToRegister }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!username || !password) {
            setError('Please fill in all fields.');
            return;
        }

        setIsLoading(true);

        setTimeout(() => {
            if (username === 'admin' && password === '123456') {
                const mockUser = {
                    userId: "123",
                    username: "admin",
                    email: "admin@example.com"
                };
                setIsLoading(false);
                onLoginSuccess(mockUser);
            } else {
                setIsLoading(false);
                setError('Login failed. Please check your details.');
            }
        }, 1500);
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2>Welcome Back</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Username or Email</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={isLoading}
                        />
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    <button type="submit" className="submit-btn" disabled={isLoading}>
                        {isLoading ? 'Loading...' : 'Login'}
                    </button>
                </form>

                <p className="register-link">
                    Don't have an account?{' '}
                    <button type="button" onClick={onNavigateToRegister} className="link-btn">
                        Register here
                    </button>
                </p>
            </div>
        </div>
    );
};

export default LoginForm;