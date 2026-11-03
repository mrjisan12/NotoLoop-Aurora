'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ResourceItem, StudentStore } from '@/types';
import { Star, MessageSquare, BookOpen, Layers, Heart, FileText, ArrowRight } from 'lucide-react';

interface StoreContentTabsProps {
  store: StudentStore;
  resources: ResourceItem[];
}

export const StoreContentTabs: React.FC<StoreContentTabsProps> = ({
  store,
  resources,
}) => {
  const [activeTab, setActiveTab] = useState<
    'Overview' | 'Notes' | 'Question Banks' | 'Guides' | 'Reviews'
  >('Overview');

  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const tabs: Array<{
    id: 'Overview' | 'Notes' | 'Question Banks' | 'Guides' | 'Reviews';
    label: string;
    count?: number;
  }> = [
    { id: 'Overview', label: 'Overview', count: resources.length },
    {
      id: 'Notes',
      label: 'Notes',
      count: resources.filter((r) => r.docType === 'Notes').length,
    },
    {
      id: 'Question Banks',
      label: 'Question Banks',
      count: resources.filter(
        (r) => r.docType === 'Question Bank' || r.docType === 'Past Paper'
      ).length,
    },
    {
      id: 'Guides',
      label: 'Guides',
      count: resources.filter(
        (r) => r.docType === 'Study Guide' || r.docType === 'Formula Sheet'
      ).length,
    },
    { id: 'Reviews', label: 'Reviews', count: store.reviewCount },
  ];

  const filteredResources = resources.filter((res) => {
    if (activeTab === 'Overview') return true;
    if (activeTab === 'Notes') return res.docType === 'Notes';
    if (activeTab === 'Question Banks')
      return res.docType === 'Question Bank' || res.docType === 'Past Paper';
    if (activeTab === 'Guides')
      return res.docType === 'Study Guide' || res.docType === 'Formula Sheet';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Navigation Tabs (Pure White & Navy with Lime Accent) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-1.5 shadow-xs flex items-center gap-1.5 overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-lime-50 text-[#003366] border border-lime-300 shadow-xs'
                  : 'text-[#003366]/75 hover:text-[#003366] hover:bg-slate-50'
              }`}
            >
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && (
                <span
                  className={`text-[11px] font-black px-2 py-0.5 rounded-full transition-colors ${
                    isActive
                      ? 'bg-[#84CC16]/20 text-[#003366] border border-[#84CC16]/40'
                      : 'bg-slate-100 text-[#003366]/70'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content Display */}
      {activeTab === 'Reviews' ? (
        <div className="space-y-4 max-w-3xl">
          {/* Overall Rating Summary Card */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div>
              <div className="flex items-center gap-3">
                <span className="text-3xl sm:text-4xl font-black text-[#003366]">
                  {store.rating}
                </span>
                <div>
                  <div className="flex text-amber-400 text-sm">
                    {'★'.repeat(5)}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Based on {store.reviewCount} verified student ratings
                  </p>
                </div>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200 self-start sm:self-center">
              <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
              99% Positive Feedback
            </span>
          </div>

          {/* Student Reviews List */}
          {[
            {
              author: 'Fahim Shakil',
              uni: 'NSU · ECE',
              course: 'CSE110 Complete Notes',
              rating: 5,
              date: '2 days ago',
              comment:
                'Hands down the cleanest notes for CSE110. Her tracing tables on 2D arrays and recursion saved my final exam grade. 10/10 recommend!',
            },
            {
              author: 'Tahmid Hasan',
              uni: 'BRAC · CSE',
              course: 'BRAC CSE215 OOP Notes',
              rating: 5,
              date: '1 week ago',
              comment:
                'Clear OOP explanations with real Java syntax examples. Much better than the university slide decks alone.',
            },
            {
              author: 'Sabrina Rahman',
              uni: 'IUB · BBA',
              course: 'Business Law Notes',
              rating: 5,
              date: '3 weeks ago',
              comment:
                'IRAC framework examples for Bangladesh Contract Act cases were pure gold. Got an A in my midterm!',
            },
          ].map((rev, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2.5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#003366]">
                      {rev.author}
                    </span>
                    <span className="text-xs text-slate-400 font-normal">
                      · {rev.uni}
                    </span>
                  </div>
                  <p className="text-xs text-[#009CD4] font-semibold mt-0.5">
                    Verified purchase: {rev.course}
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex text-amber-400 text-xs justify-end">
                    {'★'.repeat(rev.rating)}
                  </div>
                  <span className="text-[10px] text-slate-400">{rev.date}</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                &ldquo;{rev.comment}&rdquo;
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {/* Section Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#003366] flex items-center gap-2">
              <span>Uploaded Notes &amp; Study Materials</span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-[#003366] border border-slate-200">
                {filteredResources.length} items
              </span>
            </h3>
          </div>

          {/* Cards Grid: Pure White, Rounded-XL, Subtle Border, High Contrast */}
          {filteredResources.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredResources.map((res) => {
                const isSaved = !!savedIds[res.id];

                return (
                  <div
                    key={res.id}
                    className="group relative flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm hover:shadow-md hover:border-[#84CC16] transition-all duration-200"
                  >
                    {/* Thumbnail Preview Area */}
                    <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-slate-50 border border-slate-100 mb-3">
                      <Image
                        src={res.thumbnailUrl}
                        alt={res.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />

                      {/* Document Type Badge */}
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-white/95 backdrop-blur-sm border border-slate-200/80 text-[10px] font-bold text-[#003366] shadow-xs">
                        {res.docType}
                      </div>

                      {/* Wishlist Heart Toggle */}
                      <button
                        onClick={(e) => toggleSave(res.id, e)}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200/80 shadow-xs flex items-center justify-center text-slate-400 hover:text-rose-500 hover:scale-110 transition-all cursor-pointer z-10"
                        aria-label="Save note"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 transition-colors ${
                            isSaved ? 'fill-rose-500 text-rose-500' : ''
                          }`}
                        />
                      </button>

                      {/* Page count pill at bottom right */}
                      {res.pageCount && (
                        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-[#003366]/85 backdrop-blur-sm text-[10px] font-mono text-white">
                          {res.pageCount} pages
                        </div>
                      )}
                    </div>

                    {/* Card Information */}
                    <div className="space-y-2 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Title: Navy Blue Font */}
                        <Link href={`/resources/${res.slug}`} className="block">
                          <h4 className="text-sm font-bold text-[#003366] hover:text-[#009CD4] transition-colors line-clamp-1">
                            {res.title}
                          </h4>
                        </Link>

                        {/* Department / Category: Subtle Muted Slate */}
                        <p className="text-xs text-slate-500 mt-1 truncate">
                          {res.university} · {res.courseCode || res.subject}
                        </p>
                      </div>

                      {/* Rating & Pricing Row */}
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                        {/* Rating with Star */}
                        <div className="flex items-center gap-1 text-xs">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span className="font-bold text-[#003366]">
                            {res.rating}
                          </span>
                          <span className="text-slate-400 font-normal">
                            ({res.reviewCount})
                          </span>
                        </div>

                        {/* Price: Bold Navy Blue with Strikethrough */}
                        <div className="flex items-baseline gap-1.5 font-mono">
                          {res.originalPrice && (
                            <span className="text-xs text-slate-400 line-through">
                              ৳{res.originalPrice}
                            </span>
                          )}
                          <span className="text-base font-black text-[#003366]">
                            ৳{res.price}
                          </span>
                        </div>
                      </div>

                      {/* View Note Link Button */}
                      <Link
                        href={`/resources/${res.slug}`}
                        className="w-full mt-1 py-2 px-3 rounded-lg bg-slate-50 hover:bg-[#003366] text-[#003366] hover:text-white border border-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-all duration-200"
                      >
                        <span>View Resource</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#84CC16]" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-12 text-center rounded-2xl bg-white border border-dashed border-slate-200 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Layers className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-[#003366]">
                No study materials found in &ldquo;{activeTab}&rdquo;
              </p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                This creator hasn&apos;t published notes in this category yet.
                Check back soon or explore their other uploads.
              </p>
              <button
                onClick={() => setActiveTab('Overview')}
                className="px-4 py-2 rounded-xl bg-[#003366] text-white text-xs font-bold hover:bg-[#002244] transition-all cursor-pointer"
              >
                Back to All Uploads
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
