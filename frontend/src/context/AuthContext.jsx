// Remembers who is logged in and shares it with all components
import { createContext, useContext, useState } from 'react';
import api from '../api/axios';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));

    // type is 'login' or 'register'
    const authenticate = async (type, form) => {
        let lastError;
        for (let attempt = 1; attempt <= 3; attempt++) {
            try {
                const { data } = await api.post(`/auth/${type}`, form);
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                setUser(data.user);
                return data.user;
            } catch (error) {
                lastError = error;
                if (error?.response?.status !== 500 || attempt === 3) break;
                await new Promise((resolve) => setTimeout(resolve, 700 * attempt));
            }
        }
        throw lastError;
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    return <AuthContext.Provider value={{ user, authenticate, logout }}>{children}</AuthContext.Provider>;
}