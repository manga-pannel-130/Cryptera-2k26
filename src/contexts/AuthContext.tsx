import React, { createContext, useContext, useEffect, useState } from 'react';
import { loginUser, registerUser } from '../api';

interface AuthContextValue {
  token: string | null;
  userEmail?: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [userEmail, setUserEmail] = useState<string | null>(() => localStorage.getItem('email'));

  useEffect(() => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  }, [token]);

  useEffect(() => {
    if (userEmail) localStorage.setItem('email', userEmail);
    else localStorage.removeItem('email');
  }, [userEmail]);

  const login = async (email: string, password: string) => {
    const res = await loginUser({ email, password });
    const data = res.data;
    setToken(data.token);
    setUserEmail(data.email || email);
  };

  const register = async (name: string, email: string, password: string) => {
    const res = await registerUser({ name, email, password });
    const data = res.data;
    setToken(data.token);
    setUserEmail(data.email || email);
  };

  const logout = () => {
    setToken(null);
    setUserEmail(null);
  };

  return (
    <AuthContext.Provider value={{ token, userEmail, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export default AuthContext;
