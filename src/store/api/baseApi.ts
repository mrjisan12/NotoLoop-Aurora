import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { API_BASE_URL, API_TOKEN } from '@/lib/apiConfig';
import { clearAuth, setCredentials, type AuthState } from '@/store/authSlice';
import type { ApiResponse, LoginRead } from '@/types/api';

interface StoreStateWithAuth {
  auth: AuthState;
}

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  credentials: 'include',
  prepareHeaders: (headers, { getState }) => {
    headers.set('X-API-Token', API_TOKEN);
    const token = (getState() as StoreStateWithAuth)?.auth?.accessToken;
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

let refreshPromise: Promise<boolean> | null = null;

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  const reqUrl = typeof args === 'string' ? args : args.url;
  const isAuthEndpoint =
    reqUrl.startsWith('/auth/login') ||
    reqUrl.startsWith('/auth/signup') ||
    reqUrl.startsWith('/auth/verify-otp') ||
    reqUrl.startsWith('/auth/refresh');

  if (result.error && result.error.status === 401 && !isAuthEndpoint) {
    if (!refreshPromise) {
      refreshPromise = (async () => {
        try {
          const refreshResult = await rawBaseQuery(
            { url: '/auth/refresh', method: 'POST', body: {} },
            api,
            extraOptions
          );
          const envelope = refreshResult.data as
            | ApiResponse<LoginRead>
            | undefined;
          if (envelope?.success && envelope.data?.access_token) {
            api.dispatch(
              setCredentials({
                accessToken: envelope.data.access_token,
                user: envelope.data.user,
              })
            );
            return true;
          }
          api.dispatch(clearAuth());
          return false;
        } catch {
          api.dispatch(clearAuth());
          return false;
        } finally {
          refreshPromise = null;
        }
      })();
    }

    const refreshed = await refreshPromise;
    if (refreshed) {
      result = await rawBaseQuery(args, api, extraOptions);
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'notoloopApi',
  baseQuery: baseQueryWithReauth,
  keepUnusedDataFor: 60,
  refetchOnFocus: false,
  refetchOnReconnect: true,
  tagTypes: [
    'Auth',
    'Profile',
    'Academic',
    'Resources',
    'ResourceDetail',
    'MyResources',
    'Stores',
    'StoreDetail',
    'StoreReviews',
    'Dashboard',
    'Library',
    'Analytics',
    'Transactions',
    'Withdrawals',
    'Blogs',
    'MyBlogs',
  ],
  endpoints: () => ({}),
});
