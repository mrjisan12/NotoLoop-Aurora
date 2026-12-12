'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ALL_RESOURCES } from '@/constants/mockData';
import { ResourceCard } from '@/components/cards/ResourceCard';
import { ResourceGridSkeleton } from '@/components/shared/Skeletons';
import { resolveMediaUrl } from '@/lib/apiConfig';
import { useGetTrendingResourcesQuery } from '@/store/api/endpoints';
import { ResourceItem } from '@/types';

export const TrendingNotesSection: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const { data: liveTrending, isLoading } = useGetTrendingResourcesQuery({ limit: 8 });

  const notesToRender: ResourceItem[] = React.useMemo(() => {
    if (!liveTrending?.length) return ALL_RESOURCES;
    return liveTrending.map((item) => ({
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
      thumbnailUrl: resolveMediaUrl(item.thumbnail_url) || ALL_RESOURCES[0].thumbnailUrl,
      whatsIncluded: [],
      previewPages: [],
      isTrending: item.is_trending,
      isFeatured: item.is_featured,
      seller: {
        id: String(item.seller.id),
        username: item.seller.username,
        storeName: item.seller.store_name,
        avatarUrl: resolveMediaUrl(item.seller.avatar_url) || ALL_RESOURCES[0].seller.avatarUrl,
        university: item.seller.university || 'NSU',
        isVerified: item.seller.is_verified,
        rating: item.seller.rating,
        salesCount: item.seller.sales_count,
      },
      createdAt: item.created_at,
      updatedAt: item.updated_at,
    }));
  }, [liveTrending]);

  // Calculate 1 step width (card width + 20px gap)
  const getStep = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return 260;
    const firstChild = el.firstElementChild as HTMLElement;
    return firstChild ? firstChild.getBoundingClientRect().width + 20 : 260;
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
    <section className="py-10 sm:py-14 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#003366] tracking-tight">
              Popular Student Notes
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Most downloaded past papers &amp; lecture notes this term
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Slider Navigation Arrow Buttons */}
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                className="w-8 h-8 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-[#003366] hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center cursor-pointer shadow-2xs active:scale-95"
                title="Previous note"
                aria-label="Previous note"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="w-8 h-8 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-[#003366] hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center cursor-pointer shadow-2xs active:scale-95"
                title="Next note"
                aria-label="Next note"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <Link
              href="/resources"
              className="group flex items-center gap-1 text-xs sm:text-sm font-bold text-[#003366] hover:text-[#84CC16] transition-colors"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Full-width Notes Slider */}
        {isLoading ? (
          <ResourceGridSkeleton count={4} />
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
            {notesToRender.map((res) => (
              <div
                key={res.id}
                className="w-[220px] sm:w-[240px] lg:w-[calc(25%-15px)] min-w-[200px] shrink-0 snap-start flex flex-col"
              >
                <ResourceCard
                  resource={res}
                  variant="vertical"
                  className="w-full h-full"
                />
              </div>
            ))}
          </div>
        </div>
        )}
      </div>
    </section>
  );
};
