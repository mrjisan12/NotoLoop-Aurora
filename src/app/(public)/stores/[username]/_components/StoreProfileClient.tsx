'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { Store } from 'lucide-react';
import { POPULAR_STORES, ALL_RESOURCES } from '@/constants/mockData';
import { resolveMediaUrl } from '@/lib/apiConfig';
import {
  useGetStoreProfileQuery,
  useGetStoreResourcesQuery,
} from '@/store/api/endpoints';
import type { ResourceItem, StudentStore } from '@/types';
import { StoreBannerHeader } from './StoreBannerHeader';
import { StoreContentTabs } from './StoreContentTabs';

interface StoreProfileClientProps {
  username: string;
}

export const StoreProfileClient: React.FC<StoreProfileClientProps> = ({
  username,
}) => {
  const decodedUsername = decodeURIComponent(username);
  const {
    data: apiStore,
    isLoading: isStoreLoading,
    isError: isStoreError,
  } = useGetStoreProfileQuery(decodedUsername);

  const { data: apiResources, isLoading: isResourcesLoading } =
    useGetStoreResourcesQuery(
      { username: decodedUsername, limit: 50 },
      { skip: !apiStore }
    );

  const demoStore = useMemo(
    () =>
      POPULAR_STORES.find(
        (s) => s.username.toLowerCase() === decodedUsername.toLowerCase()
      ) ?? null,
    [decodedUsername]
  );

  const store: StudentStore | null = useMemo(() => {
    if (apiStore) {
      return {
        id: String(apiStore.id),
        username: apiStore.store_slug || apiStore.username,
        storeName: apiStore.store_name,
        ownerName: apiStore.owner_name,
        avatarUrl: resolveMediaUrl(apiStore.avatar_url) || '',
        bannerUrl: resolveMediaUrl(apiStore.banner_url) || '',
        university: apiStore.university || 'NotoLoop',
        department: apiStore.department || 'General Studies',
        yearLevel: apiStore.year_level || 'Student',
        bio: apiStore.bio || apiStore.tagline || 'Student study notes and exam prep hub.',
        tagline: apiStore.tagline || undefined,
        rating: apiStore.rating ?? 0,
        reviewCount: apiStore.review_count ?? 0,
        salesCount: apiStore.sales_count ?? 0,
        resourcesCount: apiStore.resources_count ?? 0,
        followersCount: apiStore.followers_count ?? 0,
        isVerified: apiStore.is_verified,
      };
    }
    if (isStoreError && demoStore) {
      return demoStore;
    }
    return null;
  }, [apiStore, isStoreError, demoStore]);

  const resources: ResourceItem[] = useMemo(() => {
    if (apiResources?.items && store) {
      return apiResources.items.map((item) => ({
        id: String(item.id),
        slug: item.slug,
        title: item.title,
        description: item.description || '',
        university: store.university,
        courseCode: item.course_code || 'GEN',
        courseName: item.course_name || item.title,
        level: 'University',
        subject: item.department || store.department || 'General',
        docType: (item.doc_type as ResourceItem['docType']) || 'Notes',
        price: item.price,
        originalPrice: item.original_price ?? undefined,
        rating: item.rating ?? 0,
        reviewCount: item.review_count ?? 0,
        salesCount: item.sales_count ?? 0,
        downloadsCount: item.downloads_count ?? 0,
        pageCount: item.page_count ?? 1,
        format: 'PDF',
        language: 'English',
        thumbnailUrl: resolveMediaUrl(item.thumbnail_url) || '',
        previewPages: [],
        whatsIncluded: [],
        createdAt: item.created_at,
        updatedAt: item.created_at,
        seller: {
          id: store.id,
          username: store.username,
          storeName: store.storeName,
          avatarUrl: store.avatarUrl,
          university: store.university,
          rating: store.rating,
          salesCount: store.salesCount,
        },
      }));
    }
    if (isStoreError && demoStore) {
      return ALL_RESOURCES.filter(
        (r) => r.seller.username.toLowerCase() === demoStore.username.toLowerCase()
      );
    }
    return [];
  }, [apiResources, store, isStoreError, demoStore]);

  if (isStoreLoading && !demoStore) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center py-20">
        <div className="w-10 h-10 border-4 border-[#0B1B3D] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!store) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 p-8 text-center shadow-sm space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 text-[#003366] mx-auto flex items-center justify-center">
            <Store className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-black text-[#003366]">Store not found</h1>
          <p className="text-xs sm:text-sm text-slate-500">
            This storefront may be unpublished or does not exist yet.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <Link
              href="/resources"
              className="px-4 py-2 rounded-xl bg-[#003366] text-white text-xs font-bold hover:bg-[#002244] transition-colors"
            >
              Browse Marketplace
            </Link>
            <Link
              href="/account/dashboard"
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">
        <StoreBannerHeader
          store={store}
          initialFollowing={apiStore?.is_following ?? false}
        />
        {isResourcesLoading && !apiResources ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center text-xs text-slate-400">
            Loading store resources...
          </div>
        ) : (
          <StoreContentTabs store={store} resources={resources} />
        )}
      </div>
    </div>
  );
};
