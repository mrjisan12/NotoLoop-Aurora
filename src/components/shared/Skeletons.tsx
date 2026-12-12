import React from 'react';

export const StoreCardSkeleton: React.FC = () => (
  <div className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-xs animate-pulse">
    <div className="h-24 bg-slate-200/80" />
    <div className="px-4 pb-4 -mt-8 space-y-3">
      <div className="w-16 h-16 rounded-full bg-slate-300 border-4 border-white" />
      <div className="space-y-2">
        <div className="h-4 w-2/3 bg-slate-200 rounded-md" />
        <div className="h-3 w-1/2 bg-slate-100 rounded-md" />
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
        <div className="h-3 w-16 bg-slate-200 rounded-md" />
        <div className="h-3 w-20 bg-slate-100 rounded-md" />
      </div>
    </div>
  </div>
);

export const StoreGridSkeleton: React.FC<{ count?: number }> = ({ count = 4 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
    {Array.from({ length: count }).map((_, i) => (
      <StoreCardSkeleton key={i} />
    ))}
  </div>
);

export const ResourceCardSkeleton: React.FC = () => (
  <div className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-xs flex flex-col animate-pulse">
    <div className="aspect-[16/10] w-full bg-slate-200/80" />
    <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="h-4 w-16 bg-slate-200 rounded-full" />
          <div className="h-4 w-20 bg-slate-100 rounded-full" />
        </div>
        <div className="h-4 w-5/6 bg-slate-200 rounded-md" />
        <div className="h-3 w-2/3 bg-slate-100 rounded-md" />
      </div>
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-slate-200" />
          <div className="h-3 w-20 bg-slate-100 rounded-md" />
        </div>
        <div className="h-6 w-14 bg-slate-200 rounded-lg" />
      </div>
    </div>
  </div>
);

export const ResourceGridSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
    {Array.from({ length: count }).map((_, i) => (
      <ResourceCardSkeleton key={i} />
    ))}
  </div>
);

export const MetricCardsSkeleton: React.FC = () => (
  <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
    {Array.from({ length: 5 }).map((_, i) => (
      <div
        key={i}
        className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-3 animate-pulse"
      >
        <div className="flex items-center justify-between">
          <div className="w-9 h-9 rounded-xl bg-slate-200" />
          <div className="h-4 w-12 bg-slate-100 rounded-full" />
        </div>
        <div className="space-y-2">
          <div className="h-6 w-24 bg-slate-200 rounded-md" />
          <div className="h-3 w-28 bg-slate-100 rounded-md" />
        </div>
      </div>
    ))}
  </div>
);

export const AnalyticsChartSkeleton: React.FC = () => (
  <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-5 animate-pulse">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
      <div className="space-y-2">
        <div className="h-5 w-56 bg-slate-200 rounded-md" />
        <div className="h-3 w-72 bg-slate-100 rounded-md" />
      </div>
      <div className="h-8 w-36 bg-slate-200 rounded-xl" />
    </div>
    <div className="h-56 sm:h-64 flex items-end justify-between gap-3 pt-4 px-2">
      {[42, 65, 38, 72, 54, 80, 48, 62, 76, 58, 86, 68].map((h, i) => (
        <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-2">
          <div
            style={{ height: `${h}%` }}
            className="w-full max-w-[20px] rounded-t-xl bg-slate-200"
          />
          <div className="h-2.5 w-6 bg-slate-100 rounded" />
        </div>
      ))}
    </div>
  </div>
);

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 4 }) => (
  <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4 animate-pulse">
    <div className="flex items-center justify-between gap-3">
      <div className="h-5 w-48 bg-slate-200 rounded-md" />
      <div className="h-8 w-28 bg-slate-100 rounded-xl" />
    </div>
    <div className="divide-y divide-slate-100">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-slate-200 shrink-0" />
            <div className="space-y-2 flex-1 max-w-xs">
              <div className="h-3.5 w-3/4 bg-slate-200 rounded-md" />
              <div className="h-3 w-1/2 bg-slate-100 rounded-md" />
            </div>
          </div>
          <div className="h-5 w-16 bg-slate-100 rounded-full" />
          <div className="h-5 w-14 bg-slate-200 rounded-md" />
        </div>
      ))}
    </div>
  </div>
);

export const WithdrawPortalSkeleton: React.FC = () => (
  <div className="space-y-6 animate-pulse">
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2">
          <div className="h-3 w-28 bg-slate-100 rounded-md" />
          <div className="h-7 w-24 bg-slate-200 rounded-md" />
        </div>
      ))}
    </div>
    <TableSkeleton rows={4} />
  </div>
);

export const ReviewsBoardSkeleton: React.FC = () => (
  <div className="space-y-4 animate-pulse">
    <div className="h-6 w-48 bg-slate-200 rounded-md" />
    {Array.from({ length: 3 }).map((_, i) => (
      <div key={i} className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2.5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-200" />
          <div className="space-y-1.5">
            <div className="h-3.5 w-32 bg-slate-200 rounded-md" />
            <div className="h-2.5 w-24 bg-slate-100 rounded-md" />
          </div>
        </div>
        <div className="h-3 w-full bg-slate-100 rounded-md" />
        <div className="h-3 w-4/5 bg-slate-100 rounded-md" />
      </div>
    ))}
  </div>
);
