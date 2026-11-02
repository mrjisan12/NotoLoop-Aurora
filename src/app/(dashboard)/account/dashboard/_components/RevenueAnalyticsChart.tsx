'use client';

import React, { useState } from 'react';
import { MONTHLY_ANALYTICS_DATA } from '@/constants/mockData';
import { TrendingUp, BarChart3, Calendar } from 'lucide-react';

export const RevenueAnalyticsChart: React.FC = () => {
  const [activeMetric, setActiveMetric] = useState<'revenue' | 'volume'>('revenue');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const data = MONTHLY_ANALYTICS_DATA;
  const maxSelling = Math.max(...data.map((d) => d.selling));
  const maxVolume = Math.max(...data.map((d) => d.salesVolume));

  const hoveredData = hoveredIndex !== null ? data[hoveredIndex] : data[data.length - 1];

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-[#13112c] border border-slate-200/90 dark:border-purple-900/30 shadow-sm space-y-6">
      {/* Header and Toggle Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-purple-600" />
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
              Earnings &amp; Marketplace Velocity
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Monthly Selling (Earnings) vs Buying (Purchases) and total note downloads
          </p>
        </div>

        {/* Metric Selector Buttons */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-[#0D0B21] border border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setActiveMetric('revenue')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeMetric === 'revenue'
                ? 'bg-white dark:bg-[#181538] text-purple-600 dark:text-purple-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Earnings vs Purchases (৳)
          </button>
          <button
            onClick={() => setActiveMetric('volume')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeMetric === 'volume'
                ? 'bg-white dark:bg-[#181538] text-purple-600 dark:text-purple-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Sales Volume (Notes)
          </button>
        </div>
      </div>

      {/* Hover Info Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-2">
        <div className="flex items-center gap-6 text-xs">
          {activeMetric === 'revenue' ? (
            <>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-purple-600" />
                <span className="text-slate-500 font-medium">Selling (Earnings):</span>
                <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                  ৳{hoveredData.selling.toLocaleString('en-US')}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-indigo-400" />
                <span className="text-slate-500 font-medium">Buying (Spent):</span>
                <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                  ৳{hoveredData.buying.toLocaleString('en-US')}
                </span>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-purple-600" />
              <span className="text-slate-500 font-medium">Notes Sold:</span>
              <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                {hoveredData.salesVolume} downloads
              </span>
            </div>
          )}
        </div>

        <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
          Month: {hoveredData.month} 2026
        </span>
      </div>

      {/* SVG Interactive Chart Canvas */}
      <div className="relative h-64 w-full pt-4">
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
          <div className="border-b border-dashed border-slate-400 w-full" />
          <div className="border-b border-dashed border-slate-400 w-full" />
          <div className="border-b border-dashed border-slate-400 w-full" />
          <div className="border-b border-dashed border-slate-400 w-full" />
        </div>

        {/* Interactive Bar and Curve representation */}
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
                  <div className="absolute -top-12 z-30 px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[10px] font-bold shadow-lg pointer-events-none whitespace-nowrap animate-in fade-in zoom-in-95">
                    {activeMetric === 'revenue'
                      ? `+৳${d.selling} / -৳${d.buying}`
                      : `${d.salesVolume} sales`}
                  </div>
                )}

                {/* Bars */}
                {activeMetric === 'revenue' ? (
                  <div className="w-full flex items-end justify-center gap-1 sm:gap-1.5 h-full">
                    {/* Selling Bar */}
                    <div
                      style={{ height: `${sellingHeight}%` }}
                      className={`w-full max-w-[18px] rounded-t-lg transition-all duration-300 ${
                        isHovered
                          ? 'bg-purple-500 ring-2 ring-purple-400'
                          : 'bg-gradient-to-t from-purple-700 to-indigo-600 group-hover:from-purple-600 group-hover:to-indigo-500'
                      }`}
                    />
                    {/* Buying Bar */}
                    <div
                      style={{ height: `${buyingHeight}%` }}
                      className={`w-full max-w-[18px] rounded-t-lg transition-all duration-300 ${
                        isHovered
                          ? 'bg-indigo-400 ring-1 ring-indigo-300'
                          : 'bg-indigo-300 dark:bg-indigo-900 group-hover:bg-indigo-400'
                      }`}
                    />
                  </div>
                ) : (
                  <div className="w-full flex items-end justify-center h-full">
                    <div
                      style={{ height: `${volumeHeight}%` }}
                      className={`w-full max-w-[24px] rounded-t-lg transition-all duration-300 ${
                        isHovered
                          ? 'bg-purple-500 ring-2 ring-purple-400'
                          : 'bg-gradient-to-t from-purple-600 to-violet-400 group-hover:scale-105'
                      }`}
                    />
                  </div>
                )}

                {/* Month Label */}
                <span
                  className={`mt-2 text-[10px] sm:text-xs font-semibold transition-colors ${
                    isHovered
                      ? 'text-purple-600 dark:text-purple-400 font-bold'
                      : 'text-slate-400'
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
  );
};

