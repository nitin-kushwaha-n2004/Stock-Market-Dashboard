import { createContext, useContext, useState, useEffect } from 'react';
import API from '../services/api';

// 1. AuthContext - stores user, token, watchlist count, role
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [watchlistCount, setWatchlistCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // Load user from token on mount
  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          const res = await API.get('/auth/profile');
          setUser(res.data);
          // Load watchlist count
          const wRes = await API.get('/watchlist');
          setWatchlistCount(wRes.data.length);
        } catch {
          logout();
        }
      }
      setLoading(false);
    };
    loadUser();
  }, [token]);

  const login = async (email, password) => {
    const res = await API.post('/auth/login', { email, password });
    localStorage.setItem('token', res.data.token);
    setToken(res.data.token);
    setUser(res.data);
    return res.data;
  };

  const signup = async (name, email, password, role) => {
    const res = await API.post('/auth/signup', { name, email, password, role });
    localStorage.setItem('token', res.data.token);
    setToken(res.data.token);
    setUser(res.data);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setWatchlistCount(0);
  };

  const refreshWatchlistCount = async () => {
    try {
      const res = await API.get('/watchlist');
      setWatchlistCount(res.data.length);
    } catch {}
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, watchlistCount, login, signup, logout, refreshWatchlistCount }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
