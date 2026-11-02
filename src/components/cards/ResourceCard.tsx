'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Heart, FileText } from 'lucide-react';
import { ResourceItem } from '@/types';

interface ResourceCardProps {
  resource: ResourceItem;
  className?: string;
  variant?: 'vertical' | 'horizontal';
}

export const ResourceCard: React.FC<ResourceCardProps> = ({
  resource,
  className = '',
  variant = 'horizontal',
}) => {
  const [isSaved, setIsSaved] = useState(false);

  // Horizontal Card Variant (matches the clean white marketplace catalog)
  if (variant === 'horizontal') {
    return (
      <Link
        href={`/resources/${resource.slug}`}
        className={`group relative flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-purple-300 hover:shadow-md transition-all duration-200 cursor-pointer ${className}`}
      >
        {/* Left: Book Cover Image */}
        <div className="relative w-20 sm:w-24 h-28 sm:h-32 rounded-xl overflow-hidden shadow-sm shrink-0 bg-slate-100 border border-slate-200/70">
          <Image
            src={resource.thumbnailUrl}
            alt={resource.title}
            fill
            sizes="120px"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Book Spine 3D effect */}
          <div className="absolute inset-y-0 left-0 w-1.5 bg-black/20 backdrop-blur-[0.5px]" />
          
          {/* Subtle doc type badge */}
          <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/60 text-[9px] font-semibold text-white/90">
            {resource.docType}
          </div>
        </div>

        {/* Right: Content details */}
        <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch py-0.5">
          <div>
            <h4 className="text-sm font-bold text-slate-900 group-hover:text-purple-600 transition-colors line-clamp-1">
              {resource.title}
            </h4>

            <p className="text-xs text-slate-400 mt-1 font-medium truncate">
              {resource.university} · {resource.courseCode || resource.subject}
            </p>
          </div>

          <div className="mt-2 space-y-1">
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-bold text-slate-900">
                ৳{resource.price}
              </span>
              {resource.originalPrice && (
                <span className="text-xs text-slate-400 line-through">
                  ({resource.originalPrice})
                </span>
              )}
            </div>

            <div className="flex items-center gap-1 text-xs text-slate-600">
              <Star className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
              <span className="font-bold text-slate-800">{resource.rating}</span>
              <span className="text-slate-400">({resource.reviewCount})</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Vertical Card Variant: Exact match to 2nd Image (Clean white paper preview card)
  return (
    <div
      className={`group relative flex flex-col rounded-2xl bg-white border border-slate-200/80 p-3 shadow-sm hover:shadow-md hover:border-purple-300 transition-all duration-200 ${className}`}
    >
      {/* Document Sheet Thumbnail with Paper Effect & Watermark */}
      <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center p-2.5">
        <Image
          src={resource.thumbnailUrl}
          alt={resource.title}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Paper Sheet Preview effect with diagonal watermark */}
        <div className="absolute inset-2 bg-white/75 backdrop-blur-[0.5px] rounded border border-slate-200/60 p-2 flex flex-col justify-between pointer-events-none">
          <div className="space-y-1.5">
            <div className="h-1.5 w-1/3 bg-purple-500/40 rounded-full" />
            <div className="h-1 w-full bg-slate-400/30 rounded-full" />
            <div className="h-1 w-5/6 bg-slate-400/25 rounded-full" />
            <div className="h-1 w-4/6 bg-slate-400/20 rounded-full" />
          </div>
          {/* Diagonal Preview watermark */}
          <div className="text-[14px] font-black uppercase text-purple-600/20 rotate-[-25deg] self-center tracking-widest border border-dashed border-purple-400/20 px-2 py-0.5 rounded">
            Preview
          </div>
          <div className="flex justify-between items-center text-[8px] text-slate-400">
            <span>{resource.docType}</span>
            <span>{resource.pageCount}p</span>
          </div>
        </div>

        {/* Heart Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsSaved(!isSaved);
          }}
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/95 border border-slate-200/80 shadow-sm flex items-center justify-center text-slate-400 hover:text-rose-500 hover:scale-110 transition-all cursor-pointer z-10"
          aria-label="Save note"
        >
          <Heart
            className={`w-3.5 h-3.5 transition-colors ${
              isSaved ? 'fill-rose-500 text-rose-500' : ''
            }`}
          />
        </button>
      </div>

      {/* Card Content Details (Compact & clean, no empty spaces) */}
      <div className="mt-2.5 space-y-1">
        <Link href={`/resources/${resource.slug}`} className="block">
          <h4 className="text-sm font-bold text-slate-900 group-hover:text-purple-600 transition-colors line-clamp-1">
            {resource.title}
          </h4>
        </Link>

        <p className="text-xs text-slate-400 font-medium">
          {resource.university} · {resource.courseCode || resource.subject}
        </p>

        <div className="flex items-center gap-1 text-xs text-slate-600 pt-0.5">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="font-semibold text-slate-800">{resource.rating}</span>
          <span className="text-slate-400">({resource.reviewCount})</span>
        </div>

        <div className="pt-1 text-base font-extrabold text-slate-900">
          ৳{resource.price}
        </div>
      </div>
    </div>
  );
};
