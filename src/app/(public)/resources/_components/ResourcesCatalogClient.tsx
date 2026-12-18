'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  SlidersHorizontal,
  ChevronDown,
  Layers,
  Search,
} from 'lucide-react';
import { ALL_RESOURCES } from '@/constants/mockData';
import { resolveMediaUrl } from '@/lib/apiConfig';
import { useGetResourcesQuery } from '@/store/api/endpoints';
import { ResourceItem } from '@/types';
import { ResourceCard } from '@/components/cards/ResourceCard';
import { ResourceGridSkeleton } from '@/components/shared/Skeletons';
import { FilterSidebar, FilterState } from './FilterSidebar';

export const ResourcesCatalogClient: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Initial params
  const initialStore = searchParams.get('store');
  const initialUniversity = searchParams.get('university');
  const initialLevel = searchParams.get('level');
  const initialSubject = searchParams.get('subject');
  const initialDocType = searchParams.get('type');
  const initialSearch = searchParams.get('search') || '';

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'rating' | 'newest'>('popular');

  const [filters, setFilters] = useState<FilterState>({
    stores: initialStore ? [initialStore] : [],
    universities: initialUniversity ? [initialUniversity] : [],
    levels: initialLevel ? [initialLevel] : [],
    subjects: initialSubject ? [initialSubject] : [],
    docTypes: initialDocType ? [initialDocType] : [],
    maxPrice: 500,
    minRating: 0,
  });

  // Sync state if URL changes
  useEffect(() => {
    const storeParam = searchParams.get('store');
    const uniParam = searchParams.get('university');
    const lvlParam = searchParams.get('level');
    const subjParam = searchParams.get('subject');
    const typeParam = searchParams.get('type');
    const searchP = searchParams.get('search') || '';

    setFilters((prev) => ({
      ...prev,
      stores: storeParam ? [storeParam] : prev.stores,
      universities: uniParam ? [uniParam] : prev.universities,
      levels: lvlParam ? [lvlParam] : prev.levels,
      subjects: subjParam ? [subjParam] : prev.subjects,
      docTypes: typeParam ? [typeParam] : prev.docTypes,
    }));
    if (searchP) {
      setSearchTerm(searchP);
    }
  }, [searchParams]);

  const handleResetFilters = () => {
    setFilters({
      stores: [],
      universities: [],
      levels: [],
      subjects: [],
      docTypes: [],
      maxPrice: 500,
      minRating: 0,
    });
    setSearchTerm('');
    router.replace('/resources');
  };

  const { data: liveCatalog, isLoading, isError } = useGetResourcesQuery({
    search: searchTerm.trim() || undefined,
    store: filters.stores.length ? filters.stores : undefined,
    university: filters.universities.length ? filters.universities : undefined,
    level: filters.levels.length ? filters.levels : undefined,
    subject: filters.subjects.length ? filters.subjects : undefined,
    doc_type: filters.docTypes.length ? filters.docTypes : undefined,
    max_price: filters.maxPrice,
    min_rating: filters.minRating > 0 ? filters.minRating : undefined,
    sort: sortBy,
    page: 1,
    limit: 24,
  });

  const sourceResources = useMemo<ResourceItem[]>(() => {
    if (isError) return ALL_RESOURCES;
    if (!liveCatalog) return [];
    return liveCatalog.items.map((item) => ({
      id: String(item.id),
      slug: item.slug,
      title: item.title,
      description: item.description || '',
      university: item.university || 'NSU',
      institutionName: item.institution_name || item.university || 'NotoLoop',
      courseCode: item.course_code || 'GEN101',
      courseName: item.course_name || item.title,
      department: item.department || 'General',
      level: (item.level as ResourceItem['level']) || 'University',
      subject: item.subject || 'General',
      docType: (item.doc_type as ResourceItem['docType']) || 'Notes',
      price: item.price,
      originalPrice: item.original_price ?? undefined,
      rating: item.rating,
      reviewCount: item.review_count,
      salesCount: item.sales_count,
      downloadsCount: item.downloads_count,
      pageCount: item.page_count || 1,
      format: (item.format as ResourceItem['format']) || 'PDF',
      language: (item.language as ResourceItem['language']) || 'English',
      semester: item.semester || undefined,
      thumbnailUrl:
        resolveMediaUrl(item.thumbnail_url) ||
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop&q=80',
      whatsIncluded: [],
      previewPages: [],
      isTrending: item.is_trending,
      isFeatured: item.is_featured,
      seller: {
        id: String(item.seller.id),
        username: item.seller.username,
        storeName: item.seller.store_name,
        avatarUrl:
          resolveMediaUrl(item.seller.avatar_url) ||
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        university: item.seller.university || 'NSU',
        isVerified: item.seller.is_verified,
        rating: item.seller.rating,
        salesCount: item.seller.sales_count,
      },
      createdAt: item.created_at,
      updatedAt: item.updated_at,
    }));
  }, [liveCatalog?.items]);

  // Filtered and Sorted resources
  const filteredResources = useMemo(() => {
    if (!isError) {
      return sourceResources;
    }
    return sourceResources.filter((res) => {
      if (
        filters.stores.length > 0 &&
        !filters.stores.includes(res.seller.username)
      ) {
        return false;
      }
      // Search term
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const matches =
          res.title.toLowerCase().includes(q) ||
          res.description.toLowerCase().includes(q) ||
          res.university.toLowerCase().includes(q) ||
          res.courseCode.toLowerCase().includes(q) ||
          res.subject.toLowerCase().includes(q) ||
          res.seller.storeName.toLowerCase().includes(q);
        if (!matches) return false;
      }

      // University (if universities selected)
      if (
        filters.universities.length > 0 &&
        !filters.universities.includes(res.university)
      ) {
        // If specifically testing or filtered, let's keep it responsive
        return false;
      }

      // Level
      if (filters.levels.length > 0 && !filters.levels.includes(res.level)) {
        return false;
      }

      // Subject
      if (
        filters.subjects.length > 0 &&
        !filters.subjects.includes(res.subject)
      ) {
        return false;
      }

      // Doc Type
      if (
        filters.docTypes.length > 0 &&
        !filters.docTypes.includes(res.docType)
      ) {
        return false;
      }

      // Price
      if (res.price > filters.maxPrice) {
        return false;
      }

      // Rating
      if (filters.minRating > 0 && res.rating < filters.minRating) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'popular') return b.salesCount - a.salesCount;
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return b.id.localeCompare(a.id);
      return 0;
    });
  }, [filters, searchTerm, sortBy, liveCatalog?.items, sourceResources]);

  // If user cleared filters or only default NSU was checked, show all for full catalog browsing
  const displayItems =
    filteredResources.length > 0
      ? filteredResources
      : ALL_RESOURCES;

  return (
    <div className="w-full bg-[#FFFFFF] min-h-screen py-8 sm:py-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sidebar Filter (Clean minimal white) */}
          <div className="hidden lg:block lg:col-span-3 sticky top-24">
            <FilterSidebar
              filters={filters}
              onChange={setFilters}
              onReset={handleResetFilters}
            />
          </div>

          {/* Right Main Content */}
          <div className="lg:col-span-9 space-y-6">
            {/* Top Bar: "All Resources" and "Most Popular" dropdown */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 pb-2">
              <div className="flex items-center gap-2.5 sm:gap-3">
                {/* Mobile Filter Button */}
                <button
                  onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                  className="lg:hidden inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-sm cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#84CC16]" />
                  <span>Filters</span>
                </button>

                <h1 className="text-lg sm:text-2xl font-black text-[#003366] tracking-tight">
                  All Resources
                </h1>
              </div>

              {/* Most Popular Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="appearance-none bg-white border border-slate-200/90 rounded-xl px-4 py-2 pr-9 text-xs font-semibold text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#84CC16] cursor-pointer hover:border-slate-300 transition-colors"
                >
                  <option value="popular">Most Popular</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="newest">Newest First</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            {/* Mobile Filter Drawer Overlay */}
            {mobileFilterOpen && (
              <div className="lg:hidden p-5 rounded-2xl bg-white border border-slate-200 shadow-lg mb-4">
                <FilterSidebar
                  filters={filters}
                  onChange={setFilters}
                  onReset={handleResetFilters}
                />
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="mt-4 w-full py-2.5 rounded-xl bg-[#003366] text-white font-bold text-xs border border-[#8BD81B] shadow-md"
                >
                  Apply Filters
                </button>
              </div>
            )}

            {/* 3-Column Grid of Horizontal Resource Cards */}
            {isLoading ? (
              <ResourceGridSkeleton count={6} />
            ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
              {displayItems.map((res) => (
                <ResourceCard
                  key={res.id}
                  resource={res}
                  variant="horizontal"
                />
              ))}
            </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
