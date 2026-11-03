import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { POPULAR_STORES, ALL_RESOURCES } from '@/constants/mockData';
import { StoreBannerHeader } from './_components/StoreBannerHeader';
import { StoreContentTabs } from './_components/StoreContentTabs';

interface StorePageProps {
  params: Promise<{ username: string }>;
}

export async function generateStaticParams() {
  return POPULAR_STORES.map((s) => ({
    username: s.username,
  }));
}

export async function generateMetadata({
  params,
}: StorePageProps): Promise<Metadata> {
  const { username } = await params;
  const store = POPULAR_STORES.find((s) => s.username === username) || POPULAR_STORES[0];

  return {
    title: `${store.storeName} (@${store.username}) | Notoloop Creator Store`,
    description: store.bio,
  };
}

async function StoreContent({ params }: StorePageProps) {
  const { username } = await params;
  const store = POPULAR_STORES.find((s) => s.username === username) || POPULAR_STORES[0];

  if (!store) {
    notFound();
  }

  // Resources belonging to this seller (or all for demo)
  const storeResources = ALL_RESOURCES.filter(
    (r) => r.seller.username === store.username
  );
  const displayResources =
    storeResources.length > 0 ? storeResources : ALL_RESOURCES.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">
        {/* Store Banner & Profile Header */}
        <StoreBannerHeader store={store} />

        {/* Store Tabs and Filtered Resources Grid */}
        <StoreContentTabs store={store} resources={displayResources} />
      </div>
    </div>
  );
}

export default function StoreProfilePage(props: StorePageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center py-20">
          <div className="w-10 h-10 border-4 border-[#0B1B3D] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <StoreContent {...props} />
    </Suspense>
  );
}
