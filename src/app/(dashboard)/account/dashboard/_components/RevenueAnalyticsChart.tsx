'use client';

import React, { useState } from 'react';
import { MONTHLY_ANALYTICS_DATA } from '@/constants/mockData';
import { Calendar, ChevronDown } from 'lucide-react';

export const RevenueAnalyticsChart: React.FC = () => {
  const [activeMetric, setActiveMetric] = useState<'revenue' | 'volume'>('revenue');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const data = MONTHLY_ANALYTICS_DATA;
  const maxSelling = Math.max(...data.map((d) => d.selling));
  const maxVolume = Math.max(...data.map((d) => d.salesVolume));

  const hoveredData = hoveredIndex !== null ? data[hoveredIndex] : data[data.length - 1];

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-5 sm:space-y-6">
      {/* Header and Toggle Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#84CC16]" />
            <h3 className="text-base sm:text-lg font-black text-[#0B1B3D] tracking-tight">
              Earnings &amp; Marketplace Velocity
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Monthly Selling (Earnings) vs Buying (Purchases) and total note downloads
          </p>
        </div>

        {/* Metric Selector & Date Controls */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto">
          {/* Metric Toggle */}
          <div className="grid grid-cols-2 sm:flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200/80 w-full sm:w-auto">
            <button
              onClick={() => setActiveMetric('revenue')}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer text-center ${
                activeMetric === 'revenue'
                  ? 'bg-[#0B1B3D] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#0B1B3D]'
              }`}
            >
              Earnings vs Purchases (৳)
            </button>
            <button
              onClick={() => setActiveMetric('volume')}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer text-center ${
                activeMetric === 'volume'
                  ? 'bg-[#0B1B3D] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#0B1B3D]'
              }`}
            >
              Sales Volume (Notes)
            </button>
          </div>

          {/* Date Filter Dropdown */}
          <div className="inline-flex items-center justify-between sm:justify-start gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-[#003366] w-full sm:w-auto shrink-0">
            <Calendar className="w-3.5 h-3.5 text-[#003366]" />
            <span>Month: {hoveredData.month} 2026</span>
            <ChevronDown className="w-3 h-3 text-slate-400 ml-0.5" />
          </div>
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
          Oct 2026 Live Telemetry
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
