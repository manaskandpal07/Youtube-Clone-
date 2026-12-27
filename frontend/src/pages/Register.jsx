// Sign up page
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { authenticate } = useAuth();
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await authenticate('register', Object.fromEntries(new FormData(e.target)));
            navigate('/');
        } catch (err) {
            const message = err?.response?.data?.message;
            setError(
                message ||
                'Server temporarily unavailable. Wait 10 seconds and try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="form" onSubmit={submit} autoComplete="off">
            <h2>Sign up</h2>
            <input name="name" placeholder="Name" required autoComplete="name" />
            <input name="email" type="email" placeholder="Email" required autoComplete="off" />
            <input name="password" type="password" placeholder="Password" minLength="6" required autoComplete="new-password" />
            {error && <p className="error">{error}</p>}
            <button disabled={loading}>{loading ? 'Signing up...' : 'Sign up'}</button>
        </form>
    );
}