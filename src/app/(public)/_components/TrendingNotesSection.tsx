import React from 'react';
import Link from 'next/link';
import { ArrowRight, Bot, Sparkles } from 'lucide-react';
import { ALL_RESOURCES } from '@/constants/mockData';
import { ResourceCard } from '@/components/cards/ResourceCard';

export const TrendingNotesSection: React.FC = () => {
  // First 4 trending notes
  const trendingResources = [
    ALL_RESOURCES[0], // NSU CSE110 Final Notes
    ALL_RESOURCES[9], // A-Level Biology Notes
    ALL_RESOURCES[10], // BRAC CSE215 Notes
    ALL_RESOURCES[1], // Physics Formula Sheet
  ];

  return (
    <section className="py-10 sm:py-14 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Trending Resources
          </h2>

          <Link
            href="/resources"
            className="group flex items-center gap-1 text-xs sm:text-sm font-bold text-purple-600 hover:text-purple-700 transition-colors"
          >
            <span>View all</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 12-Column Layout matching 2nd image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: 4 Resource Cards (8 Columns) */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
              {trendingResources.map((res) => (
                <ResourceCard
                  key={res.id}
                  resource={res}
                  variant="vertical"
                />
              ))}
            </div>
          </div>

          {/* Right: "Need help? Ask NoteLoop AI" Light Purple Card (4 Columns) */}
          <div className="lg:col-span-4 flex">
            <div className="relative w-full rounded-3xl bg-gradient-to-b from-[#F5F3FF] via-[#EDE9FE]/60 to-[#F5F3FF] border border-purple-200/80 p-6 flex flex-col justify-between items-center text-center shadow-sm">
              <div className="space-y-1.5 w-full">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Need help?
                  <span className="text-purple-600 block mt-1">
                    Ask NoteLoop AI
                  </span>
                </h3>

                <p className="text-xs text-slate-500 leading-relaxed max-w-[220px] mx-auto pt-1">
                  Get instant answers, study plans, explanations and more!
                </p>
              </div>

              {/* 3D-Style Friendly Purple Robot Icon in Circle */}
              <div className="my-5 flex items-center justify-center">
                <div className="relative w-20 h-20 rounded-full bg-gradient-to-tr from-purple-200 via-purple-100 to-indigo-100 p-1 shadow-inner flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center shadow-lg shadow-purple-600/30">
                    <Bot className="w-9 h-9 text-white" />
                  </div>
                </div>
              </div>

              {/* Chat Now CTA Button */}
              <div className="w-full">
                <Link
                  href="/ai-chat"
                  className="w-full py-2.5 px-6 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-600/25 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Chat now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
