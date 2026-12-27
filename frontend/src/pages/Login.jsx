// Login page
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [error, setError] = useState('');
    const { authenticate } = useAuth();
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        try {
            await authenticate('login', Object.fromEntries(new FormData(e.target)));
            navigate('/');
        } catch {
            setError('Login failed. Check your email and password.');
        }
    };

    return (
        <form className="form" onSubmit={submit}>
            <h2>Login</h2>
            <input name="email" type="email" placeholder="Email" required />
            <input name="password" type="password" placeholder="Password" required />
            {error && <p className="error">{error}</p>}
            <button>Login</button>
            <Link to="/register">Create an account</Link>
        </form>
    );
}