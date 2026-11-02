import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { POPULAR_STORES } from '@/constants/mockData';
import { StudentStoreCard } from '@/components/cards/StudentStoreCard';

export const PopularStoresSection: React.FC = () => {
  return (
    <section className="py-10 sm:py-14 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#003366] tracking-tight">
              Popular Student Stores
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Top-rated peer-to-peer sellers from leading universities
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

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {POPULAR_STORES.map((store) => (
            <StudentStoreCard key={store.id} store={store} />
          ))}
        </div>
      </div>
    </section>
  );
};
