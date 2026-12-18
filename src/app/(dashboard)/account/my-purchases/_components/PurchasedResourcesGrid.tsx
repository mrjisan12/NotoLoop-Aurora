'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  BookOpen,
  Download,
  Eye,
  Store,
  Calendar,
  Sparkles,
  ExternalLink,
  FileText,
  RefreshCw,
} from 'lucide-react';
import { useGetPurchasedLibraryQuery } from '@/store/api/endpoints';
import { PurchasedLibraryItemRead } from '@/types/api';
import { resolveMediaUrl } from '@/lib/apiConfig';
import { ResourceReaderModal } from './ResourceReaderModal';
import { Button } from '@/components/ui/Button';

export const PurchasedResourcesGrid: React.FC = () => {
  const { data, isLoading, isError, refetch } = useGetPurchasedLibraryQuery();
  const [activeResource, setActiveResource] =
    useState<PurchasedLibraryItemRead | null>(null);
  const [isReaderOpen, setIsReaderOpen] = useState(false);

  const purchases = data ?? [];

  const handleOpenReader = (item: PurchasedLibraryItemRead) => {
    setActiveResource(item);
    setIsReaderOpen(true);
  };

  const handleDownload = (item: PurchasedLibraryItemRead) => {
    const href = resolveMediaUrl(item.download_url);
    if (!href) return;
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#0B1B3D] tracking-tight">
            My Purchased Resources
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Library of study materials, lecture summaries, and past papers unlocked with your account
          </p>
        </div>

        <Link
          href="/resources"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1B3D] hover:bg-[#142d5f] text-white border border-[#8BD81B]/40 text-xs font-bold shadow-xs transition-all w-full sm:w-auto"
        >
          <Sparkles className="w-4 h-4 text-[#8BD81B]" />
          <span>Find More Notes</span>
        </Link>
      </div>

      {/* Loading Skeleton */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {[1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 animate-pulse space-y-4"
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-20 sm:w-20 sm:h-24 rounded-xl bg-slate-200 shrink-0" />
                <div className="flex-1 space-y-2.5">
                  <div className="h-4 w-24 rounded bg-slate-200" />
                  <div className="h-4 w-3/4 rounded bg-slate-200" />
                  <div className="h-3 w-1/2 rounded bg-slate-100" />
                  <div className="h-3 w-1/3 rounded bg-slate-100" />
                </div>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div className="h-4 w-20 rounded bg-slate-200" />
                <div className="flex gap-2">
                  <div className="h-8 w-16 rounded-lg bg-slate-200" />
                  <div className="h-8 w-24 rounded-lg bg-slate-200" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="p-8 rounded-2xl bg-white border border-red-200 text-center space-y-3">
          <p className="text-sm font-bold text-red-600">
            Could not load your purchased resources.
          </p>
          <Button variant="secondary" size="sm" onClick={() => refetch()} className="gap-1.5">
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry</span>
          </Button>
        </div>
      ) : purchases.length === 0 ? (
        <div className="p-10 rounded-2xl bg-white border border-slate-200 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#0B1B3D]">
            No purchased resources yet
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Once you purchase or unlock a study note from the marketplace, it will appear here for instant viewing and PDF download.
          </p>
          <div className="pt-2">
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#003366] text-white text-xs font-bold hover:bg-[#0B1B3D] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#84CC16]" />
              <span>Browse Marketplace</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {purchases.map((item) => {
            const thumbnailSrc = resolveMediaUrl(item.thumbnail_url);
            const purchasedDate = new Date(item.purchased_at).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            });

            return (
              <div
                key={item.purchase_id}
                className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between gap-4 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start gap-3.5 sm:gap-4">
                  {/* Thumbnail */}
                  <div className="relative w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-slate-100 flex items-center justify-center">
                    {thumbnailSrc ? (
                      <Image
                        src={thumbnailSrc}
                        alt={item.title}
                        fill
                        sizes="80px"
                        className="object-cover"
                        unoptimized
                      />
                    ) : (
                      <FileText className="w-7 h-7 text-slate-400" />
                    )}
                    {item.page_count ? (
                      <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/70 text-[9px] font-bold text-white">
                        {item.page_count}p
                      </span>
                    ) : null}
                  </div>

                  {/* Title & Metadata */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-[#0B1B3D] border border-slate-200">
                        {item.doc_type}
                      </span>
                      {item.course_code ? (
                        <span className="text-xs text-slate-400 font-medium">
                          {item.course_code}
                        </span>
                      ) : null}
                    </div>

                    <Link
                      href={`/resources/${item.slug}`}
                      className="text-sm font-bold text-[#0B1B3D] hover:text-[#003366] hover:underline line-clamp-1 block"
                    >
                      {item.title}
                    </Link>

                    <div className="flex items-center gap-1.5 mt-2 text-xs text-slate-500">
                      <Store className="w-3.5 h-3.5 text-[#84CC16] shrink-0" />
                      <span>By</span>
                      {item.seller_store_slug ? (
                        <Link
                          href={`/stores/${item.seller_store_slug}`}
                          className="font-bold text-[#003366] hover:underline flex items-center gap-0.5 truncate"
                        >
                          <span className="truncate">{item.seller_name}</span>
                          <ExternalLink className="w-3 h-3 inline shrink-0" />
                        </Link>
                      ) : (
                        <span className="font-bold text-[#003366] truncate">
                          {item.seller_name}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-1">
                      <Calendar className="w-3 h-3" />
                      <span>Purchased on {purchasedDate}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Price and Action Buttons */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-500">
                    Paid:{' '}
                    <span className="text-[#0B1B3D] font-black text-sm">
                      {item.amount_paid === 0 ? 'Free' : `${item.amount_paid} BDT`}
                    </span>
                  </span>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleOpenReader(item)}
                      className="gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5 text-slate-600" />
                      <span>View</span>
                    </Button>

                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleDownload(item)}
                      className="gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Reader Modal */}
      <ResourceReaderModal
        isOpen={isReaderOpen}
        onClose={() => setIsReaderOpen(false)}
        resource={activeResource}
      />
    </div>
  );
};

