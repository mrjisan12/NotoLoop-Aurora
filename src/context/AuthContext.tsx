'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import { API_BASE_URL, API_TOKEN, resolveMediaUrl } from '@/lib/apiConfig';
import { DEFAULT_AVATAR_URL } from '@/lib/defaultAvatar';
import { type MockUser } from '@/lib/mockUsers';
import { StudyLevel } from '@/constants/institutions';
import {
  useLoginMutation,
  useLogoutMutation,
  useSetupMyStoreMutation,
} from '@/store/api/endpoints';
import { clearAuth, setAuthUser, setCredentials } from '@/store/authSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import type { UserRead } from '@/types/api';

export type AuthUser = MockUser;

interface AuthContextType {
  user: AuthUser | null;
  apiUser: UserRead | null;
  isLoggedIn: boolean;
  isHydrated: boolean;
  login: (
    email: string,
    password?: string
  ) => Promise<{ success: boolean; error?: string; status?: number }>;
  logout: () => Promise<void>;
  updateUser: (updates: Partial<AuthUser>) => void;
  openStore: (storeData: {
    storeName: string;
    bio: string;
    payoutMethod: string;
    payoutWallet: string;
    username?: string;
    storeTagline?: string;
    focusCourses?: string;
  }) => Promise<{ success: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function mapApiUserToAuthUser(u: UserRead): AuthUser {
  const p = u.profile;
  const avatar = resolveMediaUrl(p?.avatar_url) || DEFAULT_AVATAR_URL;

  return {
    id: String(u.id),
    name: u.full_name,
    email: u.email,
    password: '',
    avatar,
    avatarUrl: avatar,
    username: p?.store_slug || u.username,
    storeName: p?.store_name || `${u.full_name}'s Study Hub`,
    uploadedNotesCount: 0,
    purchasedNotesCount: 0,
    university: p?.institution_name || 'University Student',
    study_level: (p?.study_level as StudyLevel) || 'university',
    studyLevel: (p?.study_level as StudyLevel) || 'university',
    department: p?.department || '',
    year: p?.academic_year || '',
    has_store: Boolean(p?.has_store),
    phone: u.phone_no || '',
    student_id_number: p?.student_id_number || '',
    is_verified: Boolean(u.is_verified && u.is_profile_approved),
    store_info: p?.has_store
      ? {
          name: p.store_name || `${u.full_name}'s Study Hub`,
          rating: 5.0,
          reviews_count: 0,
          conversion_rate: '0.0%',
          verified: Boolean(p.is_store_verified),
          bio: p.store_bio || p.bio || '',
          payout_method: p.payout_method || undefined,
          payout_wallet: p.payout_wallet || undefined,
          bank_account:
            p.payout_method === 'Bank Account' && p.bank_account_number
              ? {
                  account_name: p.bank_account_name || '',
                  account_number: p.bank_account_number || '',
                  bank_name: p.bank_name || '',
                  district_name: p.bank_district || '',
                  branch_name: p.bank_branch || '',
                  phone_number: p.bank_phone || '',
                }
              : undefined,
        }
      : undefined,
    metrics: {
      total_selling_amount: p?.wallet_balance ?? 0,
      total_buying_amount: 0,
      total_notes_sold: 0,
      uploaded_notes_count: 0,
      purchased_notes_count: 0,
      growth_percentage: '+0.0%',
    },
    recent_purchases: [],
    products: [],
  };
}

function extractApiError(err: unknown, fallback: string): { message: string; status?: number } {
  if (err && typeof err === 'object') {
    const e = err as { status?: number; data?: { message?: string; detail?: string } };
    const message = e.data?.message || e.data?.detail || fallback;
    return { message, status: e.status };
  }
  return { message: fallback };
}

function getTokenRemainingMs(token: string | null): number | null {
  if (!token) return null;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const json = atob(base64);
    const payload = JSON.parse(json) as { exp?: number };
    if (typeof payload.exp !== 'number') return null;
    return payload.exp * 1000 - Date.now();
  } catch {
    return null;
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const dispatch = useAppDispatch();
  const { user: apiUser, accessToken, isAuthenticated, isHydrated } =
    useAppSelector((state) => state.auth);
  const refreshingRef = useRef(false);

  const [loginMutation] = useLoginMutation();
  const [logoutMutation] = useLogoutMutation();
  const [setupStoreMutation] = useSetupMyStoreMutation();

  const refreshSilently = useCallback(async () => {
    if (refreshingRef.current) return;
    refreshingRef.current = true;
    try {
      const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Token': API_TOKEN,
        },
        body: JSON.stringify({}),
      });
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          dispatch(clearAuth());
        }
        return;
      }
      const envelope = (await res.json()) as {
        success?: boolean;
        data?: { access_token?: string; user?: UserRead };
      };
      if (envelope?.success && envelope.data?.access_token && envelope.data?.user) {
        dispatch(
          setCredentials({
            accessToken: envelope.data.access_token,
            user: envelope.data.user,
          })
        );
      }
    } catch {
      // Ignore transient network errors; baseQueryWithReauth handles retry on next API call
    } finally {
      refreshingRef.current = false;
    }
  }, [dispatch]);

  // Proactively keep access token fresh before expiry & on tab focus
  useEffect(() => {
    if (!isHydrated || !isAuthenticated || !accessToken) return;

    const REFRESH_BUFFER_MS = 5 * 60 * 1000; // Refresh 5 minutes before expiry
    const remainingMs = getTokenRemainingMs(accessToken);

    if (remainingMs !== null && remainingMs <= REFRESH_BUFFER_MS) {
      void refreshSilently();
      return;
    }

    const waitMs =
      remainingMs !== null
        ? Math.max(remainingMs - REFRESH_BUFFER_MS, 30_000)
        : 20 * 60 * 1000;

    const timer = window.setTimeout(() => {
      void refreshSilently();
    }, waitMs);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        const left = getTokenRemainingMs(accessToken);
        if (left !== null && left <= REFRESH_BUFFER_MS) {
          void refreshSilently();
        }
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [accessToken, isAuthenticated, isHydrated, refreshSilently]);

  const user = useMemo(
    () => (apiUser ? mapApiUserToAuthUser(apiUser) : null),
    [apiUser]
  );

  const login = useCallback(
    async (
      email: string,
      password: string = ''
    ): Promise<{ success: boolean; error?: string; status?: number }> => {
      try {
        const res = await loginMutation({
          identifier: email.trim(),
          password,
        }).unwrap();
        if (res.success && res.data?.access_token) {
          dispatch(
            setCredentials({
              accessToken: res.data.access_token,
              user: res.data.user,
            })
          );
          return { success: true };
        }
        return { success: false, error: res.message || 'Sign in failed.' };
      } catch (err) {
        const { message, status } = extractApiError(
          err,
          'Invalid email/username or password.'
        );
        return { success: false, error: message, status };
      }
    },
    [dispatch, loginMutation]
  );

  const logout = useCallback(async () => {
    try {
      await logoutMutation().unwrap();
    } catch {
      // Clear local auth even if server cookie was already absent
    } finally {
      dispatch(clearAuth());
    }
  }, [dispatch, logoutMutation]);

  const updateUser = useCallback(
    (updates: Partial<AuthUser>) => {
      if (!apiUser) return;
      const nextUser: UserRead = {
        ...apiUser,
        full_name: updates.name ?? apiUser.full_name,
        phone_no: updates.phone ?? apiUser.phone_no,
        profile: apiUser.profile
          ? {
              ...apiUser.profile,
              department: updates.department ?? apiUser.profile.department,
              academic_year: updates.year ?? apiUser.profile.academic_year,
              student_id_number:
                updates.student_id_number ?? apiUser.profile.student_id_number,
            }
          : apiUser.profile,
      };
      dispatch(setAuthUser(nextUser));
    },
    [apiUser, dispatch]
  );

  const openStore = useCallback(
    async (storeData: {
      storeName: string;
      bio: string;
      payoutMethod: string;
      payoutWallet: string;
      username?: string;
      storeTagline?: string;
      focusCourses?: string;
    }): Promise<{ success: boolean; error?: string }> => {
      try {
        const res = await setupStoreMutation({
          store_name: storeData.storeName,
          username: storeData.username || apiUser?.username,
          store_tagline: storeData.storeTagline,
          bio: storeData.bio,
          focus_courses: storeData.focusCourses,
          payout_method: storeData.payoutMethod,
          payout_wallet: storeData.payoutWallet,
        }).unwrap();
        if (res.success && res.data?.user) {
          dispatch(setAuthUser(res.data.user));
          return { success: true };
        }
        return { success: false, error: res.message || 'Unable to set up store.' };
      } catch (err) {
        const { message } = extractApiError(err, 'Unable to set up store.');
        return { success: false, error: message };
      }
    },
    [apiUser?.username, dispatch, setupStoreMutation]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        apiUser,
        isLoggedIn: isAuthenticated && Boolean(apiUser),
        isHydrated,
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
    return {
      user: null,
      apiUser: null,
      isLoggedIn: false,
      isHydrated: false,
      login: async () => ({ success: false, error: 'AuthProvider missing' }),
      logout: async () => {},
      updateUser: () => {},
      openStore: async () => ({ success: false, error: 'AuthProvider missing' }),
    };
  }
  return context;
};
