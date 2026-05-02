import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

const BASE = ' https://parfumsbackend-dhfeszkh.b4a.run/api';

export function AuthProvider({ children }) {
    const [user, setUser]       = useState(null);
    const [token, setToken]     = useState(localStorage.getItem('auth_token') || null);
    const [loading, setLoading] = useState(true);

    // Set axios auth header whenever token changes
    useEffect(() => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            axios.get(`${BASE}/auth/me`)
                .then(r => setUser(r.data.user))
                .catch(() => { clearAuth(); })
                .finally(() => setLoading(false));
        } else {
            delete axios.defaults.headers.common['Authorization'];
            setLoading(false);
        }
    }, [token]);

    const clearAuth = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('auth_token');
        delete axios.defaults.headers.common['Authorization'];
    };

    const login = async (email, password) => {
        const r = await axios.post(`${BASE}/auth/login`, { email, password });
        const { user, access_token } = r.data;
        localStorage.setItem('auth_token', access_token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;
        setToken(access_token);
        setUser(user);
        return user;
    };

    const register = async (name, email, password, password_confirmation) => {
        const r = await axios.post(`${BASE}/auth/register`, { name, email, password, password_confirmation });
        const { user, access_token } = r.data;
        localStorage.setItem('auth_token', access_token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;
        setToken(access_token);
        setUser(user);
        return user;
    };

    const logout = async () => {
        try { await axios.post(`${BASE}/auth/logout`); } catch (e) {}
        clearAuth();
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
