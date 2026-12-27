// Sign up page
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
    const [error, setError] = useState('');
    const { authenticate } = useAuth();
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        try {
            await authenticate('register', Object.fromEntries(new FormData(e.target)));
            navigate('/');
        } catch (err) {
            setError(err?.response?.data?.message || 'Sign up failed. Please check your details and try again.');
        }
    };

    return (
        <form className="form" onSubmit={submit}>
            <h2>Sign up</h2>
            <input name="name" placeholder="Name" required />
            <input name="email" type="email" placeholder="Email" required />
            <input name="password" type="password" placeholder="Password" minLength="6" required />
            {error && <p className="error">{error}</p>}
            <button>Sign up</button>
        </form>
    );
}