'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CURRENT_USER } from '@/constants/mockData';

export interface AuthUser {
  id: string;
  name: string;
  username: string;
  email: string;
  avatarUrl: string;
  storeName: string;
  university: string;
  department: string;
  uploadedNotesCount?: number;
  purchasedNotesCount?: number;
}

interface AuthContextType {
  user: AuthUser | null;
  isLoggedIn: boolean;
  login: (email?: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Default to logged-in as requested by user, with localStorage sync
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [user, setUser] = useState<AuthUser | null>(CURRENT_USER);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('noteloop_auth');
      if (saved !== null) {
        const val = saved === 'true';
        setIsLoggedIn(val);
        setUser(val ? CURRENT_USER : null);
      }
    } catch {
      // Fallback
    }
  }, []);

  const login = (email?: string) => {
    setIsLoggedIn(true);
    setUser({
      ...CURRENT_USER,
      email: email || CURRENT_USER.email,
    });
    try {
      localStorage.setItem('noteloop_auth', 'true');
    } catch {}
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
    try {
      localStorage.setItem('noteloop_auth', 'false');
    } catch {}
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    // Return a safe fallback if accessed outside provider during prerender
    return {
      user: CURRENT_USER,
      isLoggedIn: true,
      login: () => {},
      logout: () => {},
    };
  }
  return context;
};
