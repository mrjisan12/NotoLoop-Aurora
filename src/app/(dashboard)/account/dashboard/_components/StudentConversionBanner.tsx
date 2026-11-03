'use client';

import React, { useState } from 'react';
import { Sparkles, ArrowRight, TrendingUp, ShieldCheck } from 'lucide-react';
import { OpenStoreModal } from '@/components/modals/OpenStoreModal';

export const StudentConversionBanner: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white via-lime-50/40 to-emerald-50/60 border-2 border-lime-200/80 p-5 sm:p-7 shadow-xs">
        {/* Subtle background glow */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#84CC16]/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100/90 text-lime-900 border border-lime-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#65A30D]" />
              <span>Student Creator Economy</span>
            </div>

            <h2 className="text-lg sm:text-2xl font-black text-[#0B1B3D] tracking-tight leading-snug">
              Monetize your semester notes! Turn your class study materials into passive income.
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Top student creators in your university earn up to{' '}
              <strong className="text-[#0B1B3D] font-bold">৳15,000/month</strong> by uploading their handwritten exam summaries, formula sheets, and solved question banks.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-500">
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-[#84CC16]" />
                <span>Instant bKash/Nagad Payouts</span>
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <TrendingUp className="w-3.5 h-3.5 text-[#0284C7]" />
                <span>Keep 85% Royalty</span>
              </span>
            </div>
          </div>

          <div className="shrink-0 pt-2 lg:pt-0">
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#0B1B3D] hover:bg-[#142d5f] text-white text-xs sm:text-sm font-bold border-2 border-[#84CC16] shadow-md hover:shadow-emerald-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <span>🚀 Open Your Store &amp; Start Selling</span>
              <ArrowRight className="w-4 h-4 text-[#84CC16]" />
            </button>
          </div>
        </div>
      </div>

      <OpenStoreModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

