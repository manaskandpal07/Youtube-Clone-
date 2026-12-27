// Upar ka bar: menu, logo, search, day/night, account
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ onMenu }) {
    const [q, setQ] = useState('');
    // pichli baar wali theme yaad rakhta hai
    const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    // theme badalne par page par "dark" class lagti ya hatti hai
    useEffect(() => {
        document.body.classList.toggle('dark', dark);
        localStorage.setItem('theme', dark ? 'dark' : 'light');
    }, [dark]);

    const search = (e) => {
        e.preventDefault();
        if (q.trim()) navigate(`/search?q=${encodeURIComponent(q)}`);
    };

    return (
        <nav className="navbar">
            <div className="nav-left">
                <button className="icon-btn" onClick={onMenu} aria-label="Menu">☰</button>
                <Link to="/" className="logo">
                    <span className="logo-badge">▶</span><span className="logo-text">MyTube</span>
                </Link>
            </div>
            <form className="search" onSubmit={search}>
                <input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} />
                <button aria-label="Search">🔍</button>
            </form>
            <div className="nav-right">
                <button className="icon-btn" onClick={() => setDark(!dark)} aria-label="Day or night mode">
                    {dark ? '☀️' : '🌙'}
                </button>
                {user ? (
                    <>
                        <Link to="/upload" className="upload-link">＋ Create</Link>
                        <Link to={`/channel/${user._id}`} className="avatar">{user.name[0]}</Link>
                        <button onClick={logout}>Logout</button>
                    </>
                ) : (
                    <Link to="/login" className="signin">Sign in</Link>
                )}
            </div>
        </nav>
    );
}