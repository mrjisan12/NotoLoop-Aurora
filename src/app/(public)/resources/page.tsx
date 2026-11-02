import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { ResourcesCatalogClient } from './_components/ResourcesCatalogClient';

export const metadata: Metadata = {
  title: 'Explore All Resources | NotoLoop',
  description:
    'Browse university lecture notes, past exam papers, formula sheets, and study materials across Bangladesh universities.',
};

export default function ResourcesPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-semibold text-slate-500">
              Loading note catalog...
            </p>
          </div>
        </div>
      }
    >
      <ResourcesCatalogClient />
    </Suspense>
  );
}

