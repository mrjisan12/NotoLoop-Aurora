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
} from 'lucide-react';
import { USER_PURCHASED_RESOURCES } from '@/constants/mockData';
import { UserPurchasedResource } from '@/types';
import { ResourceReaderModal } from './ResourceReaderModal';
import { Button } from '@/components/ui/Button';

export const PurchasedResourcesGrid: React.FC = () => {
  const [purchases, setPurchases] = useState<UserPurchasedResource[]>(
    USER_PURCHASED_RESOURCES
  );
  const [activeResource, setActiveResource] =
    useState<UserPurchasedResource | null>(null);
  const [isReaderOpen, setIsReaderOpen] = useState(false);

  const handleOpenReader = (item: UserPurchasedResource) => {
    setActiveResource(item);
    setIsReaderOpen(true);
  };

  const handleDownload = (title: string) => {
    alert(`Downloading "${title}" as an unlocked PDF...`);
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

      {/* Grid of Purchased Notes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {purchases.map((item) => (
          <div
            key={item.id}
            className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between gap-4 hover:shadow-sm transition-shadow"
          >
            <div className="flex items-start gap-3.5 sm:gap-4">
              {/* Thumbnail */}
              <div className="relative w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
                <Image
                  src={item.thumbnailUrl}
                  alt={item.title}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
                <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/70 text-[9px] font-bold text-white">
                  {item.pageCount}p
                </span>
              </div>

              {/* Title & Metadata */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-[#0B1B3D] border border-slate-200">
                    {item.university}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    {item.courseCode}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-[#0B1B3D] line-clamp-1">
                  {item.title}
                </h3>

                <div className="flex items-center gap-1.5 mt-2 text-xs text-slate-500">
                  <Store className="w-3.5 h-3.5 text-[#84CC16]" />
                  <span>By</span>
                  <Link
                    href={`/stores/${item.sellerUsername}`}
                    className="font-bold text-[#003366] hover:underline flex items-center gap-0.5"
                  >
                    <span>{item.sellerStoreName}</span>
                    <ExternalLink className="w-3 h-3 inline" />
                  </Link>
                </div>

                <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-1">
                  <Calendar className="w-3 h-3" />
                  <span>Purchased on {item.purchaseDate}</span>
                </div>
              </div>
            </div>

            {/* Bottom Row: Price and Mandatory Action Buttons */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">
                Paid: <span className="text-[#0B1B3D] font-black text-sm">৳{item.price}</span>
              </span>

              <div className="flex items-center gap-2">
                {/* 1. Direct View (open reader) */}
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleOpenReader(item)}
                  className="gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5 text-slate-600" />
                  <span>View</span>
                </Button>

                {/* 2. Direct Download (PDF download) */}
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleDownload(item.title)}
                  className="gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Reader Modal */}
      <ResourceReaderModal
        isOpen={isReaderOpen}
        onClose={() => setIsReaderOpen(false)}
        resource={activeResource}
      />
    </div>
  );
};

