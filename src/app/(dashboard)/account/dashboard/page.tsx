'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { StoreOverviewBanner } from './_components/StoreOverviewBanner';
import { MetricCards } from './_components/MetricCards';
import { StudentPurchasedLibrary } from './_components/StudentPurchasedLibrary';
import { ProfileCompletionTracker } from './_components/ProfileCompletionTracker';

const RevenueAnalyticsChart = dynamic(
  () =>
    import('./_components/RevenueAnalyticsChart').then(
      (mod) => mod.RevenueAnalyticsChart
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-72 rounded-2xl bg-white border border-slate-200 animate-pulse" />
    ),
  }
);

const RecentProductsTable = dynamic(
  () =>
    import('./_components/RecentProductsTable').then(
      (mod) => mod.RecentProductsTable
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-64 rounded-2xl bg-white border border-slate-200 animate-pulse" />
    ),
  }
);

export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* 1. Store & Student Identity Banner */}
      <StoreOverviewBanner />

      {/* 2. Unified 5-Metric Cards Grid */}
      <MetricCards />

      {/* 3. Main Content Split: Analytics & Products (Left 8 cols) + Profile Completion Tracker (Right 4 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Main Stream */}
        <div className="xl:col-span-8 space-y-6 min-w-0">
          <RevenueAnalyticsChart />
          <RecentProductsTable />
        </div>

        {/* Right Tracking Column */}
        <div className="xl:col-span-4 space-y-6 xl:sticky xl:top-20">
          <ProfileCompletionTracker />
        </div>
      </div>

      {/* 4. Full-Width Purchased Notes Library */}
      <StudentPurchasedLibrary />
    </div>
  );
}
