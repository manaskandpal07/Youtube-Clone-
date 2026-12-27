// Side menu icons ke saath; current page highlight hota hai
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
    const { user } = useAuth();
    const links = [
        { to: '/', icon: '🏠', label: 'Home' },
        { to: '/history', icon: '🕘', label: 'History' },
        { to: '/upload', icon: '⬆️', label: 'Upload' },
    ];
    if (user) links.push({ to: `/channel/${user._id}`, icon: '👤', label: 'My channel' });

    return (
        <aside className="sidebar">
            {links.map((l) => (
                <NavLink key={l.to} to={l.to} end>
                    <span>{l.icon}</span><span>{l.label}</span>
                </NavLink>
            ))}
        </aside>
    );
}