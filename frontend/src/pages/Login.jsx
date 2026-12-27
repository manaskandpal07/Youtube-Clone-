// Login page
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { authenticate } = useAuth();
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await authenticate('login', Object.fromEntries(new FormData(e.target)));
            navigate('/');
        } catch (err) {
            const message = err?.response?.data?.message;
            setError(message || 'Server temporarily unavailable. Wait 10 seconds and try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="form" onSubmit={submit} autoComplete="off">
            <h2>Login</h2>
            <input name="email" type="email" placeholder="Email" required autoComplete="username" />
            <input name="password" type="password" placeholder="Password" required autoComplete="current-password" />
            {error && <p className="error">{error}</p>}
            <button disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
            <Link to="/register">Create an account</Link>
        </form>
    );
}