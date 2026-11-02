import React from 'react';
import { Metadata } from 'next';
import { StoreOverviewBanner } from './_components/StoreOverviewBanner';
import { MetricCards } from './_components/MetricCards';
import { RevenueAnalyticsChart } from './_components/RevenueAnalyticsChart';
import { RecentProductsTable } from './_components/RecentProductsTable';

export const metadata: Metadata = {
  title: 'Seller & Student Dashboard | NotoLoop',
  description:
    'Track your note sales, revenue analytics, student buyer conversion rate, and store metrics.',
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <StoreOverviewBanner />
      <MetricCards />
      <RevenueAnalyticsChart />
      <RecentProductsTable />
    </div>
  );
}

