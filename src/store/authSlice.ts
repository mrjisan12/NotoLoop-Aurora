import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { UserRead } from '@/types/api';

const AUTH_STORAGE_KEY = 'notoloop_auth_v1';

export interface PaymentRequiredInfo {
  email: string;
  signupFeeAmount: number;
  registrationPaymentStatus: string;
}

export interface AuthState {
  accessToken: string | null;
  user: UserRead | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
  paymentRequiredInfo: PaymentRequiredInfo | null;
}

const initialState: AuthState = {
  accessToken: null,
  user: null,
  isAuthenticated: false,
  isHydrated: false,
  paymentRequiredInfo: null,
};

function persistAuth(accessToken: string | null, user: UserRead | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (accessToken && user) {
      window.localStorage.setItem(
        AUTH_STORAGE_KEY,
        JSON.stringify({ accessToken, user })
      );
    } else {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    hydrateAuthFromStorage(state) {
      if (typeof window === 'undefined') {
        state.isHydrated = true;
        return;
      }
      try {
        const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as {
            accessToken?: string;
            user?: UserRead;
          };
          if (parsed?.accessToken && parsed?.user) {
            state.accessToken = parsed.accessToken;
            state.user = parsed.user;
            state.isAuthenticated = true;
          }
        }
      } catch {
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
      }
      state.isHydrated = true;
    },
    setCredentials(
      state,
      action: PayloadAction<{ accessToken: string; user: UserRead }>
    ) {
      state.accessToken = action.payload.accessToken;
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.paymentRequiredInfo = null;
      state.isHydrated = true;
      persistAuth(action.payload.accessToken, action.payload.user);
    },
    setAuthUser(state, action: PayloadAction<UserRead>) {
      state.user = action.payload;
      if (state.accessToken) {
        persistAuth(state.accessToken, action.payload);
      }
    },
    setPaymentRequired(
      state,
      action: PayloadAction<PaymentRequiredInfo | null>
    ) {
      state.paymentRequiredInfo = action.payload;
      if (action.payload) {
        state.accessToken = null;
        state.isAuthenticated = false;
        persistAuth(null, null);
      }
    },
    clearAuth(state) {
      state.accessToken = null;
      state.user = null;
      state.isAuthenticated = false;
      state.paymentRequiredInfo = null;
      state.isHydrated = true;
      persistAuth(null, null);
    },
  },
});

export const {
  hydrateAuthFromStorage,
  setCredentials,
  setAuthUser,
  setPaymentRequired,
  clearAuth,
} = authSlice.actions;

export default authSlice.reducer;
