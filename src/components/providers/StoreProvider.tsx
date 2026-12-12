'use client';

import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { makeStore, type AppStore } from '@/store';
import { hydrateAuthFromStorage } from '@/store/authSlice';

// Created outside React render so Next.js 16 Cache Components prerendering stays deterministic.
const ssrStore: AppStore | null = typeof window === 'undefined' ? makeStore() : null;
let browserStore: AppStore | null = null;

function getAppStore(): AppStore {
  if (typeof window === 'undefined') {
    return ssrStore ?? makeStore();
  }
  if (!browserStore) {
    browserStore = makeStore();
  }
  return browserStore;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const store = getAppStore();

  useEffect(() => {
    store.dispatch(hydrateAuthFromStorage());
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
