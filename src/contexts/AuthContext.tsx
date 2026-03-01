import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { User, UserRole } from '@/types';
import { loginUser, startSession } from '@/services/api';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('crm_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user?.role === 'staff') {
      startSession().catch(() => {});
    }
  }, [user]);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const data = await loginUser(email, password);
      const userData = data.user;
      setUser(userData);
      localStorage.setItem('crm_user', JSON.stringify(userData));
      localStorage.setItem('token', data.token);
      
      if (userData.role === 'staff') {
        await startSession();
      }
      
      return true;
    } catch (error) {
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('crm_user');
    localStorage.removeItem('token');
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
