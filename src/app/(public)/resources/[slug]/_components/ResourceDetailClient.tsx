'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { ChevronRight, FileText } from 'lucide-react';
import { ALL_RESOURCES } from '@/constants/mockData';
import { resolveMediaUrl } from '@/lib/apiConfig';
import {
  useGetResourceBySlugQuery,
  useGetResourcePreviewQuery,
} from '@/store/api/endpoints';
import type { ResourceItem } from '@/types';
import type { ResourceCatalogItemRead } from '@/types/api';
import { PdfWatermarkedPreview } from './PdfWatermarkedPreview';
import { NotePurchaseCard } from './NotePurchaseCard';
import { NoteReviewsSection } from './NoteReviewsSection';
import { ResourceCard } from '@/components/cards/ResourceCard';

interface ResourceDetailClientProps {
  slug: string;
}

function mapCatalogItem(
  item: ResourceCatalogItemRead,
  previewPages: string[] = [],
  whatsIncluded: string[] = []
): ResourceItem {
  return {
    id: String(item.id),
    slug: item.slug,
    title: item.title,
    description: item.description || '',
    university: item.institution_name || item.university || 'NotoLoop',
    courseCode: item.course_code || 'GEN',
    courseName: item.course_name || item.title,
    level: (item.level as ResourceItem['level']) || 'University',
    subject: item.subject || item.department || 'General',
    docType: (item.doc_type as ResourceItem['docType']) || 'Notes',
    price: item.price,
    originalPrice: item.original_price ?? undefined,
    rating: item.rating ?? 0,
    reviewCount: item.review_count ?? 0,
    salesCount: item.sales_count ?? 0,
    downloadsCount: item.downloads_count ?? 0,
    pageCount: item.page_count ?? 1,
    format: (item.format as ResourceItem['format']) || 'PDF',
    language: item.language || 'English',
    semester: item.semester ?? undefined,
    thumbnailUrl: resolveMediaUrl(item.thumbnail_url) || '',
    previewPages,
    whatsIncluded,
    isTrending: item.is_trending,
    isFeatured: item.is_featured,
    updatedAt: item.updated_at,
    seller: {
      id: String(item.seller.id),
      username: item.seller.store_slug || item.seller.username,
      storeName: item.seller.store_name,
      avatarUrl: resolveMediaUrl(item.seller.avatar_url) || '',
      university: item.seller.university || 'NotoLoop',
      rating: item.seller.rating ?? 0,
      salesCount: item.seller.sales_count ?? 0,
    },
  };
}

export const ResourceDetailClient: React.FC<ResourceDetailClientProps> = ({
  slug,
}) => {
  const decodedSlug = decodeURIComponent(slug);
  const {
    data: apiDetail,
    isLoading,
    isError,
  } = useGetResourceBySlugQuery(decodedSlug);

  const { data: apiPreview } = useGetResourcePreviewQuery(decodedSlug, {
    skip: !apiDetail,
  });

  const demoResource = useMemo(
    () =>
      ALL_RESOURCES.find(
        (r) => r.slug.toLowerCase() === decodedSlug.toLowerCase()
      ) ?? null,
    [decodedSlug]
  );

  const resource: ResourceItem | null = useMemo(() => {
    if (apiDetail) {
      const previewUrls =
        apiPreview?.pages?.length
          ? apiPreview.pages
              .map((p) => resolveMediaUrl(p.image_url))
              .filter((u): u is string => Boolean(u))
          : (apiDetail.preview_pages || [])
              .map((u) => resolveMediaUrl(u))
              .filter((u): u is string => Boolean(u));

      return mapCatalogItem(
        apiDetail,
        previewUrls,
        apiDetail.whats_included || []
      );
    }
    if (isError && demoResource) {
      return demoResource;
    }
    return null;
  }, [apiDetail, apiPreview, isError, demoResource]);

  const relatedResources: ResourceItem[] = useMemo(() => {
    if (apiDetail?.related_resources) {
      return apiDetail.related_resources.map((item) => mapCatalogItem(item));
    }
    if (isError && demoResource) {
      return ALL_RESOURCES.filter(
        (r) =>
          r.id !== demoResource.id &&
          (r.university === demoResource.university ||
            r.subject === demoResource.subject)
      ).slice(0, 3);
    }
    return [];
  }, [apiDetail, isError, demoResource]);

  if (isLoading && !demoResource) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#0B1B3D] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!resource) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center shadow-sm space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 text-[#003366] mx-auto flex items-center justify-center">
            <FileText className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-black text-[#003366]">Resource not found</h1>
          <p className="text-xs sm:text-sm text-slate-500">
            This study resource may have been unlisted or removed.
          </p>
          <div className="pt-2">
            <Link
              href="/resources"
              className="inline-flex px-4 py-2 rounded-xl bg-[#003366] text-white text-xs font-bold hover:bg-[#002244] transition-colors"
            >
              Browse Marketplace
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs sm:text-sm mb-6 flex-wrap font-medium"
      >
        <Link
          href="/"
          className="text-slate-600 hover:text-[#003366] transition-colors"
        >
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <Link
          href="/resources"
          className="text-slate-600 hover:text-[#003366] transition-colors"
        >
          Resources
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <Link
          href={`/resources?university=${encodeURIComponent(resource.university)}`}
          className="text-[#003366] hover:text-[#009CD4] font-bold transition-colors"
        >
          {resource.university}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <span
          className="text-[#003366] font-black truncate max-w-[180px] xs:max-w-[240px] sm:max-w-md"
          title={resource.title}
        >
          {resource.title}
        </span>
      </nav>

      {/* Main 2-Column Product Layout: Left Preview, Right Purchase Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-7 min-w-0">
          <PdfWatermarkedPreview resource={resource} />
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-24 min-w-0">
          <NotePurchaseCard
            resource={resource}
            isPurchased={apiDetail?.is_purchased ?? false}
          />
        </div>
      </div>

      {/* Specific Note Reviews Section */}
      <NoteReviewsSection resource={resource} />

      {/* Related Resources Carousel/Grid */}
      {relatedResources.length > 0 && (
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-[#003366]">
              More from {resource.university} &amp; Similar Subjects
            </h3>
            <Link
              href="/resources"
              className="text-xs font-bold text-[#003366] hover:text-[#009CD4] flex items-center gap-1 transition-colors"
            >
              <span>Browse all</span>
              <span>→</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {relatedResources.map((item) => (
              <ResourceCard key={item.id} resource={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
