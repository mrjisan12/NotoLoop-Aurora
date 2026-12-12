import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { StoresCatalogClient } from './_components/StoresCatalogClient';

export const metadata: Metadata = {
  title: 'Student Study Stores | NotoLoop',
  description:
    'Browse and search verified peer-to-peer student stores and study note creators on NotoLoop.',
};

export default function StoresDirectoryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center py-20">
          <div className="w-10 h-10 border-4 border-[#0B1B3D] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <StoresCatalogClient />
    </Suspense>
  );
}
