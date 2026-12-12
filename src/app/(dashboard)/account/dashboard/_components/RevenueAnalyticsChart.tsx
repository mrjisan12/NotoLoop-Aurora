'use client';

import React, { useMemo, useState } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { AnalyticsChartSkeleton } from '@/components/shared/Skeletons';
import {
  useGetCreatorAnalyticsQuery,
  useGetTransactionsQuery,
} from '@/store/api/endpoints';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const RevenueAnalyticsChart: React.FC = () => {
  const { isLoggedIn } = useAuth();
  const { data: analytics, isLoading: isAnalyticsLoading } = useGetCreatorAnalyticsQuery(undefined, {
    skip: !isLoggedIn,
  });
  const { data: txData, isLoading: isTxLoading } = useGetTransactionsQuery(undefined, {
    skip: !isLoggedIn,
  });
  const [activeMetric, setActiveMetric] = useState<'revenue' | 'volume'>('revenue');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const data = useMemo(() => {
    const now = new Date();
    const buckets: Array<{ month: string; year: number; key: string; selling: number; buying: number; salesVolume: number }> = [];
    for (let i = 11; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      buckets.push({
        month: MONTH_NAMES[d.getMonth()],
        year: d.getFullYear(),
        key,
        selling: 0,
        buying: 0,
        salesVolume: 0,
      });
    }
    const byKey = new Map(buckets.map((b) => [b.key, b]));
    for (const tx of txData?.items || []) {
      const ym = tx.created_at.slice(0, 7);
      const target = byKey.get(ym);
      if (!target) continue;
      if (tx.kind === 'sale') {
        target.selling += tx.amount;
        target.salesVolume += 1;
      } else if (tx.kind === 'purchase') {
        target.buying += tx.amount;
      }
    }
    const currentBucket = buckets[buckets.length - 1];
    if (currentBucket && analytics) {
      if (currentBucket.selling === 0 && analytics.total_earnings > 0) {
        currentBucket.selling = analytics.total_earnings;
      }
      if (currentBucket.salesVolume === 0 && analytics.total_downloads_count > 0) {
        currentBucket.salesVolume = analytics.total_downloads_count;
      }
    }
    return buckets;
  }, [analytics, txData?.items]);

  const maxSelling = Math.max(1, ...data.map((d) => d.selling));
  const maxVolume = Math.max(1, ...data.map((d) => d.salesVolume));

  const hoveredData = hoveredIndex !== null ? data[hoveredIndex] : data[data.length - 1];

  if (isLoggedIn && (isAnalyticsLoading || isTxLoading)) {
    return <AnalyticsChartSkeleton />;
  }

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-5 sm:space-y-6">
      {/* Header and Toggle Controls */}
      <div className="flex flex-col gap-3 pb-4 border-b border-slate-100">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#84CC16] shrink-0" />
              <h3 className="text-base sm:text-lg font-black text-[#0B1B3D] tracking-tight">
                Earnings &amp; Marketplace Velocity
              </h3>
            </div>
            <p className="text-xs text-slate-500">
              Monthly Selling (Earnings) vs Buying (Purchases) and total note downloads
            </p>
          </div>

          {/* Date Filter Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-[#003366] self-start sm:self-auto shrink-0 whitespace-nowrap">
            <Calendar className="w-3.5 h-3.5 text-[#003366] shrink-0" />
            <span>Month: {hoveredData.month} {hoveredData.year}</span>
            <ChevronDown className="w-3 h-3 text-slate-400 ml-0.5 shrink-0" />
          </div>
        </div>

        {/* Metric Toggle */}
        <div className="inline-flex flex-wrap sm:flex-nowrap items-center p-1 rounded-xl bg-slate-100 border border-slate-200/80 self-start">
          <button
            type="button"
            onClick={() => setActiveMetric('revenue')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeMetric === 'revenue'
                ? 'bg-[#0B1B3D] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#0B1B3D]'
            }`}
          >
            Earnings vs Purchases (৳)
          </button>
          <button
            type="button"
            onClick={() => setActiveMetric('volume')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeMetric === 'volume'
                ? 'bg-[#0B1B3D] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#0B1B3D]'
            }`}
          >
            Sales Volume (Notes)
          </button>
        </div>
      </div>

      {/* Hover Info Header / Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-1">
        <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-xs">
          {activeMetric === 'revenue' ? (
            <>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#84CC16] ring-2 ring-lime-200 shrink-0" />
                <span className="text-slate-500 font-medium">Selling (Earnings):</span>
                <span className="font-black text-[#0B1B3D] text-sm">
                  ৳{hoveredData.selling.toLocaleString('en-US')}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#0B1B3D] ring-2 ring-slate-200 shrink-0" />
                <span className="text-slate-500 font-medium">Buying (Spent):</span>
                <span className="font-black text-[#0B1B3D] text-sm">
                  ৳{hoveredData.buying.toLocaleString('en-US')}
                </span>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#84CC16] ring-2 ring-lime-200 shrink-0" />
              <span className="text-slate-500 font-medium">Notes Sold:</span>
              <span className="font-black text-[#0B1B3D] text-sm">
                {hoveredData.salesVolume} downloads
              </span>
            </div>
          )}
        </div>

        <span className="text-[11px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
          {hoveredData.month} {hoveredData.year} Live Telemetry
        </span>
      </div>

      {/* SVG Interactive Chart Canvas (Horizontal scroll on narrow mobile viewports) */}
      <div className="overflow-x-auto pb-2 -mx-2 px-2 scrollbar-thin">
        <div className="relative h-56 sm:h-64 w-full min-w-[500px] sm:min-w-0 pt-4">
          {/* Horizontal light gridlines */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
            <div className="border-b border-dashed border-slate-100 w-full" />
            <div className="border-b border-dashed border-slate-100 w-full" />
            <div className="border-b border-dashed border-slate-100 w-full" />
            <div className="border-b border-dashed border-slate-100 w-full" />
          </div>

          {/* Interactive Bar representation */}
          <div className="relative h-full flex items-end justify-between gap-2 sm:gap-4 px-2">
            {data.map((d, index) => {
              const isHovered = hoveredIndex === index;
              const sellingHeight = Math.max(8, (d.selling / maxSelling) * 100);
              const buyingHeight = Math.max(4, (d.buying / maxSelling) * 100);
              const volumeHeight = Math.max(8, (d.salesVolume / maxVolume) * 100);

              return (
                <div
                  key={d.month}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="flex-1 flex flex-col items-center justify-end h-full group cursor-pointer relative"
                >
                  {/* Floating tooltip on active bar */}
                  {isHovered && (
                    <div className="absolute -top-12 z-30 px-3 py-1.5 rounded-lg bg-[#0B1B3D] text-white text-[10px] font-bold shadow-xl pointer-events-none whitespace-nowrap animate-in fade-in zoom-in-95 border border-[#8BD81B]/40">
                      {activeMetric === 'revenue'
                        ? `+৳${d.selling} / -৳${d.buying}`
                        : `${d.salesVolume} notes`}
                    </div>
                  )}

                  {/* Bars */}
                  {activeMetric === 'revenue' ? (
                    <div className="w-full flex items-end justify-center gap-1 sm:gap-1.5 h-full">
                      {/* Selling Bar: Vibrant Lime Green Gradient */}
                      <div
                        style={{ height: `${sellingHeight}%` }}
                        className={`w-full max-w-[20px] rounded-t-xl transition-all duration-300 relative group-hover:scale-y-[1.02] ${
                          isHovered
                            ? 'bg-gradient-to-t from-[#65A30D] to-[#BEF264] ring-2 ring-[#84CC16] shadow-lg shadow-[#84CC16]/30'
                            : 'bg-gradient-to-t from-[#84CC16] via-[#8BD81B] to-[#A3E635] shadow-2xs'
                        }`}
                      >
                        <div className="absolute top-0 inset-x-0 h-1 bg-white/40 rounded-t-xl" />
                      </div>
                      {/* Buying Bar: Sleek Deep Navy accent bar */}
                      <div
                        style={{ height: `${buyingHeight}%` }}
                        className={`w-full max-w-[14px] rounded-t-lg transition-all duration-300 ${
                          isHovered
                            ? 'bg-[#002244] ring-1 ring-[#0B1B3D]'
                            : 'bg-[#0B1B3D]/80 group-hover:bg-[#0B1B3D]'
                        }`}
                      />
                    </div>
                  ) : (
                    <div className="w-full flex items-end justify-center h-full">
                      {/* Volume Bar: Full Lime Green aesthetic */}
                      <div
                        style={{ height: `${volumeHeight}%` }}
                        className={`w-full max-w-[26px] rounded-t-xl transition-all duration-300 relative ${
                          isHovered
                            ? 'bg-gradient-to-t from-[#65A30D] to-[#BEF264] ring-2 ring-[#84CC16] scale-105 shadow-lg shadow-[#84CC16]/30'
                            : 'bg-gradient-to-t from-[#84CC16] via-[#8BD81B] to-[#A3E635] shadow-2xs'
                        }`}
                      >
                        <div className="absolute top-0 inset-x-0 h-1 bg-white/40 rounded-t-xl" />
                      </div>
                    </div>
                  )}

                  {/* Month Label */}
                  <span
                    className={`mt-2 text-[10px] sm:text-xs font-semibold transition-colors ${
                      isHovered
                        ? 'text-[#0B1B3D] font-black'
                        : 'text-slate-500'
                    }`}
                  >
                    {d.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
