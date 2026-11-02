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
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#003366] tracking-tight">
              Trending Resources
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Most downloaded past papers &amp; lecture notes this term
            </p>
          </div>

          <Link
            href="/resources"
            className="group flex items-center gap-1 text-xs sm:text-sm font-bold text-[#003366] hover:text-[#84CC16] transition-colors"
          >
            <span>View all</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 12-Column Layout */}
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

          {/* Right: "Need help? Ask NotoAITutor" Deep Navy Card (4 Columns) */}
          <div className="lg:col-span-4 flex">
            <div className="relative w-full rounded-3xl bg-[#003366] text-white border border-slate-700/80 p-6 flex flex-col justify-between items-center text-center shadow-md overflow-hidden">
              {/* Subtle ambient glows */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-[#84CC16]/20 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-36 h-36 bg-[#009CD4]/20 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 space-y-1.5 w-full">
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#8BD81B]/20 text-[#8BD81B] text-[11px] font-bold">
                  <Sparkles className="w-3 h-3" />
                  <span>24/7 Study Companion</span>
                </span>

                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-tight pt-1">
                  Need help?
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#84CC16] to-[#8BD81B] block mt-1">
                    Ask NotoAITutor
                  </span>
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed max-w-[220px] mx-auto pt-1 font-normal">
                  Instant exam explanations, practice MCQs, and 7-day study plans!
                </p>
              </div>

              {/* 3D-Style Friendly Robot Icon */}
              <div className="relative z-10 my-4 flex items-center justify-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#84CC16] via-[#84CC16] to-[#009CD4] p-0.5 shadow-lg shadow-emerald-500/25 flex items-center justify-center">
                  <div className="w-full h-full bg-[#002244] rounded-[14px] flex items-center justify-center">
                    <Bot className="w-8 h-8 text-[#8BD81B]" />
                  </div>
                </div>
              </div>

              {/* Chat Now CTA Button */}
              <div className="relative z-10 w-full">
                <Link
                  href="/ai-chat"
                  className="w-full py-2.5 px-6 rounded-xl bg-gradient-to-r from-[#84CC16] via-[#84CC16] to-[#8BD81B] hover:brightness-105 text-[#003366] text-xs font-black shadow-md shadow-emerald-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Chat with Tutor</span>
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
