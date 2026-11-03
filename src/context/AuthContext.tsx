'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  MockUser,
  MOCK_USERS,
  findMockUser,
  getMockUserByEmail,
} from '@/lib/mockUsers';

export type AuthUser = MockUser;

interface AuthContextType {
  user: MockUser | null;
  isLoggedIn: boolean;
  login: (
    email: string,
    password?: string
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (updates: Partial<MockUser>) => void;
  openStore: (storeData: {
    storeName: string;
    bio: string;
    payoutMethod: string;
    payoutWallet: string;
  }) => void;
}

const STORAGE_KEY = 'notoloop_session';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper to normalize user fields
function normalizeUser(u: MockUser): MockUser {
  return {
    ...u,
    avatarUrl: u.avatarUrl || u.avatar,
    username: u.username || u.name.toLowerCase().replace(/\s+/g, '_'),
    storeName: u.store_info?.name || u.storeName || `${u.name}'s Study Hub`,
    uploadedNotesCount:
      u.uploadedNotesCount ?? u.metrics.uploaded_notes_count ?? 0,
    purchasedNotesCount:
      u.purchasedNotesCount ?? u.metrics.purchased_notes_count ?? 0,
  };
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Default to student user (Tanvir Hasan) or seller (Sarah Tasnim)
  const defaultUser = normalizeUser(MOCK_USERS[1]); // Default Sarah Tasnim
  const [user, setUser] = useState<MockUser | null>(defaultUser);
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  // Load persistent session from localStorage
  useEffect(() => {
    try {
      const savedSession = localStorage.getItem(STORAGE_KEY);
      if (savedSession) {
        const parsed = JSON.parse(savedSession);
        if (parsed && parsed.email) {
          setUser(normalizeUser(parsed));
          setIsLoggedIn(true);
          return;
        }
      }
      // If no session exists yet, initialize with default user
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultUser));
    } catch {
      // Fallback
    }
  }, []);

  const login = async (
    email: string,
    password: string = 'password'
  ): Promise<{ success: boolean; error?: string }> => {
    const found = findMockUser(email, password);

    if (found) {
      const normalized = normalizeUser(found);
      setUser(normalized);
      setIsLoggedIn(true);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      } catch {}
      return { success: true };
    }

    // Also allow direct lookup if password was omitted in test quick-switch
    const foundByEmail = getMockUserByEmail(email);
    if (foundByEmail && password === 'password') {
      const normalized = normalizeUser(foundByEmail);
      setUser(normalized);
      setIsLoggedIn(true);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      } catch {}
      return { success: true };
    }

    return {
      success: false,
      error:
        'Invalid email or password. Please use student@gmail.com or seller@gmail.com with password "password".',
    };
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.setItem('noteloop_auth', 'false');
    } catch {}
  };

  const updateUser = (updates: Partial<MockUser>) => {
    if (!user) return;
    const updated = normalizeUser({ ...user, ...updates });
    setUser(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {}
  };

  const openStore = (storeData: {
    storeName: string;
    bio: string;
    payoutMethod: string;
    payoutWallet: string;
  }) => {
    if (!user) return;

    const updatedUser: MockUser = normalizeUser({
      ...user,
      has_store: true,
      storeName: storeData.storeName || `${user.name}'s Study Hub`,
      store_info: {
        name: storeData.storeName || `${user.name}'s Study Hub`,
        rating: 5.0,
        reviews_count: 0,
        conversion_rate: '0.0%',
        verified: true,
        bio: storeData.bio || 'Verified student study notes and course prep repository.',
        payout_method: storeData.payoutMethod,
        payout_wallet: storeData.payoutWallet,
      },
      metrics: {
        ...user.metrics,
        total_selling_amount: 0,
        total_buying_amount: user.metrics.total_spent || 0,
        total_notes_sold: 0,
        uploaded_notes_count: 0,
        purchased_notes_count: user.metrics.purchased_notes_count || 0,
        growth_percentage: '+0.0%',
      },
      uploadedNotesCount: 0,
      products: [],
    });

    setUser(updatedUser);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
    } catch {}
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        login,
        logout,
        updateUser,
        openStore,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    const fallback = normalizeUser(MOCK_USERS[1]);
    return {
      user: fallback,
      isLoggedIn: true,
      login: async (): Promise<{ success: boolean; error?: string }> => ({
        success: true,
      }),
      logout: () => {},
      updateUser: () => {},
      openStore: () => {},
    };
  }
  return context;
};
