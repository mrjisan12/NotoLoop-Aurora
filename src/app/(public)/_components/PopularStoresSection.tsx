'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { POPULAR_STORES } from '@/constants/mockData';
import { StudentStoreCard } from '@/components/cards/StudentStoreCard';
import { StoreGridSkeleton } from '@/components/shared/Skeletons';
import { resolveMediaUrl } from '@/lib/apiConfig';
import {
  useGetPopularStoresQuery,
  useGetStoresQuery,
} from '@/store/api/endpoints';
import { StudentStore } from '@/types';

interface PopularStoresSectionProps {
  title?: string;
  subtitle?: string;
  sort?: 'popular' | 'sales' | 'rating' | 'newest';
  viewAllHref?: string;
  bgClassName?: string;
}

export const PopularStoresSection: React.FC<PopularStoresSectionProps> = ({
  title = 'Popular Student Stores',
  subtitle = 'Top-rated peer-to-peer sellers from leading universities',
  sort = 'popular',
  viewAllHref = '/stores',
  bgClassName = 'bg-white',
}) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const { data: popularData, isLoading: isPopularLoading } =
    useGetPopularStoresQuery({ limit: 8 }, { skip: sort !== 'popular' });
  const { data: sortedData, isLoading: isSortedLoading } = useGetStoresQuery(
    { sort, limit: 8 },
    { skip: sort === 'popular' }
  );

  const liveStores = sort === 'popular' ? popularData : sortedData?.items;
  const isLoading = sort === 'popular' ? isPopularLoading : isSortedLoading;

  const storesToRender: StudentStore[] = React.useMemo(() => {
    if (!liveStores?.length) return POPULAR_STORES;
    return liveStores.map((s) => ({
      id: String(s.id),
      username: s.store_slug || s.username,
      ownerName: s.store_name,
      storeName: s.store_name,
      tagline: s.tagline || '',
      bio: s.bio || '',
      avatarUrl: resolveMediaUrl(s.avatar_url) || '',
      bannerUrl: resolveMediaUrl(s.banner_url) || '',
      isVerified: s.is_verified,
      university: s.institution_short_name || s.university || 'NotoLoop',
      department: s.department || 'General',
      yearLevel: s.year_level || '',
      rating: s.rating,
      reviewCount: s.review_count,
      salesCount: s.sales_count,
      resourcesCount: s.resources_count,
      followersCount: s.followers_count,
    }));
  }, [liveStores]);

  // Calculate 1 step width (card width + 20px gap)
  const getStep = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return 280;
    const firstChild = el.firstElementChild as HTMLElement;
    return firstChild ? firstChild.getBoundingClientRect().width + 20 : 280;
  }, []);

  const handlePrev = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -getStep(), behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (sliderRef.current) {
      const el = sliderRef.current;
      const step = getStep();
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= maxScroll - 10) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: step, behavior: 'smooth' });
      }
    }
  };

  // Auto-slide every 3 seconds (pauses on hover or touch)
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const el = sliderRef.current;
      if (!el) return;

      const step = getStep();
      const maxScroll = el.scrollWidth - el.clientWidth;

      if (el.scrollLeft >= maxScroll - 10) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: step, behavior: 'smooth' });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused, getStep]);

  // Horizontal scroll on mouse wheel while pointer is over the slider
  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        const canScrollRight = el.scrollLeft < maxScroll - 2 && e.deltaY > 0;
        const canScrollLeft = el.scrollLeft > 2 && e.deltaY < 0;

        if (canScrollRight || canScrollLeft) {
          e.preventDefault();
          el.scrollBy({ left: e.deltaY, behavior: 'auto' });
        }
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <section className={`py-10 sm:py-14 ${bgClassName} border-b border-slate-100`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#003366] tracking-tight">
              {title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Slider Navigation Arrow Buttons */}
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                className="w-8 h-8 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-[#003366] hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center cursor-pointer shadow-2xs active:scale-95"
                title="Previous store"
                aria-label="Previous store"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="w-8 h-8 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-[#003366] hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center cursor-pointer shadow-2xs active:scale-95"
                title="Next store"
                aria-label="Next store"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <Link
              href={viewAllHref}
              className="group flex items-center gap-1 text-xs sm:text-sm font-bold text-[#003366] hover:text-[#84CC16] transition-colors"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Store Cards Slider */}
        {isLoading ? (
          <StoreGridSkeleton count={4} />
        ) : (
        <div className="overflow-hidden">
          <div
            ref={sliderRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory py-1 px-0.5 [&::-webkit-scrollbar]:hidden"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {storesToRender.map((store) => (
              <div
                key={store.id}
                className="w-[260px] sm:w-[280px] lg:w-[calc(25%-15px)] min-w-[240px] shrink-0 snap-start flex flex-col"
              >
                <StudentStoreCard store={store} className="w-full h-full" />
              </div>
            ))}
          </div>
        </div>
        )}
      </div>
    </section>
  );
};
