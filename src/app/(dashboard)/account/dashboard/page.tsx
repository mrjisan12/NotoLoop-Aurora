'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { StoreOverviewBanner } from './_components/StoreOverviewBanner';
import { MetricCards } from './_components/MetricCards';
import { RevenueAnalyticsChart } from './_components/RevenueAnalyticsChart';
import { RecentProductsTable } from './_components/RecentProductsTable';
import { StudentWelcomeHeader } from './_components/StudentWelcomeHeader';
import { StudentConversionBanner } from './_components/StudentConversionBanner';
import { StudentMetricsGrid } from './_components/StudentMetricsGrid';
import { StudentPurchasedLibrary } from './_components/StudentPurchasedLibrary';

export default function DashboardPage() {
  const { user } = useAuth();
  const hasStore = Boolean(user?.has_store);

  // Dynamic Workspace Rendering based on currentUser.has_store
  if (!hasStore) {
    // Scenario A: Pure Student Dashboard (has_store: false)
    return (
      <div className="space-y-6 animate-in fade-in duration-200">
        <StudentWelcomeHeader />
        <StudentConversionBanner />
        <StudentMetricsGrid />
        <StudentPurchasedLibrary />
      </div>
    );
  }

  // Scenario B: Seller & Student Workspace (has_store: true)
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <StoreOverviewBanner />
      <MetricCards />
      <RevenueAnalyticsChart />
      <RecentProductsTable />
    </div>
  );
}
