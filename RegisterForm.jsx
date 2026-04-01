import React, { useState } from 'react';
import './RegisterForm.css';

const RegisterForm = ({ onRegisterSuccess, onNavigateToLogin }) => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!username || !email || !password) {
            setError('Please fill in all fields.');
            return;
        }

        if (!email.includes('@')) {
            setError('Please enter a valid email address.');
            return;
        }

        setIsLoading(true);

        setTimeout(() => {
            setIsLoading(false);

            const newUser = {
                userId: Math.floor(Math.random() * 1000).toString(),
                username: username,
                email: email
            };

            onRegisterSuccess(newUser);
        }, 1500);
    };

    return (
        <div className="register-container">
            <div className="register-card">
                <h2>Create an Account</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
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
                        {isLoading ? 'Registering...' : 'Register'}
                    </button>
                </form>

                <p className="login-link">
                    Already have an account?{' '}
                    <button type="button" onClick={onNavigateToLogin} className="link-btn">
                        Login here
                    </button>
                </p>
            </div>
        </div>
    );
};

export default RegisterForm;