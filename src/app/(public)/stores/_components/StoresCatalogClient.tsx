'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, Store, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { StudentStoreCard } from '@/components/cards/StudentStoreCard';
import { StoreGridSkeleton } from '@/components/shared/Skeletons';
import { resolveMediaUrl } from '@/lib/apiConfig';
import { useGetStoresQuery, useGetStudyLevelsQuery } from '@/store/api/endpoints';
import type { StudentStore } from '@/types';

export const StoresCatalogClient: React.FC = () => {
  const searchParams = useSearchParams();
  const initialSortParam = searchParams.get('sort');
  const validInitialSort: 'popular' | 'rating' | 'sales' | 'newest' =
    initialSortParam === 'rating' ||
    initialSortParam === 'sales' ||
    initialSortParam === 'newest'
      ? initialSortParam
      : 'popular';

  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [studyLevel, setStudyLevel] = useState('');
  const [sort, setSort] = useState<'popular' | 'rating' | 'sales' | 'newest'>(
    validInitialSort
  );
  const [page, setPage] = useState(1);

  const { data: studyLevelsData } = useGetStudyLevelsQuery();
  const { data: storesData, isLoading, isFetching } = useGetStoresQuery({
    search: debouncedSearch || undefined,
    study_level: studyLevel || undefined,
    sort,
    page,
    limit: 12,
  });

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const stores: StudentStore[] = useMemo(() => {
    return (storesData?.items || []).map((s) => ({
      id: String(s.id),
      username: s.store_slug || s.username,
      storeName: s.store_name,
      ownerName: s.store_name,
      avatarUrl: resolveMediaUrl(s.avatar_url) || '',
      bannerUrl: resolveMediaUrl(s.banner_url) || '',
      university: s.institution_short_name || s.university || 'NotoLoop',
      department: s.department || 'General',
      yearLevel: s.year_level || 'Student',
      bio: s.bio || s.tagline || '',
      tagline: s.tagline || undefined,
      rating: s.rating ?? 0,
      reviewCount: s.review_count ?? 0,
      salesCount: s.sales_count ?? 0,
      resourcesCount: s.resources_count ?? 0,
      followersCount: s.followers_count ?? 0,
      isVerified: s.is_verified,
    }));
  }, [storesData]);

  const total = storesData?.total ?? 0;
  const totalPages = storesData?.pages ?? 1;

  const hasFilters = Boolean(debouncedSearch || studyLevel || sort !== 'popular');

  const clearFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setStudyLevel('');
    setSort('popular');
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#84CC16]">
              <Store className="w-3.5 h-3.5" />
              Creator Directory
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-[#003366] tracking-tight mt-1">
              Student Study Stores
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Discover peer-verified student hubs, top note creators, and university-specific stores.
            </p>
          </div>
          <div className="text-xs font-bold text-slate-500 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs self-start sm:self-auto">
            {total} active store{total === 1 ? '' : 's'}
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row gap-3 items-stretch md:items-center">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search store name, @handle, university, or department..."
              aria-label="Search student stores"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-[#003366]/10 transition-all"
            />
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
            <select
              value={studyLevel}
              onChange={(e) => {
                setStudyLevel(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by study level"
              className="px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#003366] cursor-pointer"
            >
              <option value="">All Study Levels</option>
              {(studyLevelsData || []).map((lvl) => (
                <option key={lvl.id} value={lvl.code}>
                  {lvl.name}
                </option>
              ))}
            </select>

            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as typeof sort);
                setPage(1);
              }}
              aria-label="Sort stores"
              className="px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#003366] cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="sales">Most Sales</option>
              <option value="newest">Newest Stores</option>
            </select>

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Store Cards Grid */}
        {isLoading || (isFetching && stores.length === 0) ? (
          <StoreGridSkeleton count={8} />
        ) : stores.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-[#003366] mx-auto flex items-center justify-center">
              <Store className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-black text-[#003366]">No stores match your search</h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              Try searching a different store name, university, or clear your active filters.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="px-4 py-2 rounded-xl bg-[#003366] text-white text-xs font-bold hover:bg-[#002244] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
              <Link
                href="/resources"
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors"
              >
                Browse Notes
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {stores.map((store) => (
                <StudentStoreCard key={store.id} store={store} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-between pt-4 border-t border-slate-200 text-xs">
                <span className="text-slate-500 font-medium">
                  Page {page} of {totalPages} ({total} stores)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white font-bold text-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-slate-50"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white font-bold text-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-slate-50"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
