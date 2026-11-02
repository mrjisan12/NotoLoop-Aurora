import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { UNIVERSITIES } from '@/constants/mockData';
import { UniversityBadge } from '@/components/cards/UniversityBadge';

export const BrowseUniversityAndLevel: React.FC = () => {
  const levels = [
    { name: 'O-Level', query: 'O-Level' },
    { name: 'A-Level', query: 'A-Level' },
    { name: 'University', query: 'University' },
  ];

  return (
    <section className="py-10 sm:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Browse by University (8 Columns) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl sm:text-2xl font-black text-[#003366] tracking-tight">
                Browse by University
              </h3>

              <Link
                href="/resources"
                className="text-xs sm:text-sm font-bold text-[#003366] hover:text-[#84CC16] flex items-center gap-1 transition-colors"
              >
                <span>View all</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* University Badges Horizontal Wrap */}
            <div className="flex flex-wrap items-center gap-2.5">
              {UNIVERSITIES.map((uni) => (
                <UniversityBadge key={uni.code} university={uni} />
              ))}

              <Link
                href="/resources"
                className="px-3 py-2 rounded-xl bg-slate-50 hover:bg-emerald-50 text-[#003366] text-xs font-bold transition-colors inline-flex items-center justify-center border border-slate-200"
              >
                + More
              </Link>
            </div>
          </div>

          {/* Right: Browse by Level (4 Columns) */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xl sm:text-2xl font-black text-[#003366] tracking-tight">
              Browse by Level
            </h3>

            {/* Level Horizontal Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              {levels.map((lvl) => (
                <Link
                  key={lvl.name}
                  href={`/resources?level=${encodeURIComponent(lvl.query)}`}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#84CC16] hover:text-[#003366] text-xs font-bold text-slate-700 transition-all shadow-xs"
                >
                  {lvl.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
