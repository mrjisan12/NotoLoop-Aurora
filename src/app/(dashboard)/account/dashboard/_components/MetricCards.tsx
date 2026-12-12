'use client';

import React from 'react';
import {
  TrendingUp,
  ShoppingBag,
  BookOpen,
  FolderOpen,
  ArrowUpRight,
  Coins,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { MetricCardsSkeleton } from '@/components/shared/Skeletons';
import { useGetDashboardOverviewQuery } from '@/store/api/endpoints';

export const MetricCards: React.FC = () => {
  const { isLoggedIn } = useAuth();
  const { data: overview, isLoading } = useGetDashboardOverviewQuery(undefined, {
    skip: !isLoggedIn,
  });

  if (isLoggedIn && isLoading) {
    return <MetricCardsSkeleton />;
  }

  const totalSelling = overview?.total_earnings ?? 0;
  const totalBuying = overview?.wallet_balance ?? 0;
  const totalNotesSold = overview?.total_sales_count ?? 0;
  const uploadedCount = overview?.total_notes_count ?? 0;
  const purchasedCount = overview?.purchased_notes_count ?? 0;
  const growth = 'Live';

  const metrics = [
    {
      title: 'Total Selling Amount',
      value: `৳${totalSelling.toLocaleString('en-US')}`,
      subtext: 'from last month',
      badge: growth,
      trend: 'up',
      icon: TrendingUp,
      iconColor: 'text-lime-700',
      iconBg: 'bg-lime-50 border-lime-200',
      isHero: true,
    },
    {
      title: 'Wallet Balance',
      value: `৳${totalBuying.toLocaleString('en-US')}`,
      subtext: 'Available to withdraw',
      trend: 'neutral',
      icon: ShoppingBag,
      iconColor: 'text-[#003366]',
      iconBg: 'bg-slate-100 border-slate-200',
      isHero: false,
    },
    {
      title: 'Total Notes Sold',
      value: `${totalNotesSold}`,
      subtext: 'Across 4 campuses',
      trend: 'up',
      icon: Coins,
      iconColor: 'text-lime-700',
      iconBg: 'bg-lime-50 border-lime-200',
      isHero: false,
    },
    {
      title: 'Uploaded Notes Count',
      value: `${uploadedCount}`,
      subtext: '22 Pub, 2 Draft',
      trend: 'neutral',
      icon: FolderOpen,
      iconColor: 'text-[#003366]',
      iconBg: 'bg-slate-100 border-slate-200',
      isHero: false,
    },
    {
      title: 'Purchased Notes',
      value: `${purchasedCount}`,
      subtext: 'In your library',
      trend: 'neutral',
      icon: BookOpen,
      iconColor: 'text-[#003366]',
      iconBg: 'bg-slate-100 border-slate-200',
      isHero: false,
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
      {metrics.map((m) => {
        const Icon = m.icon;
        return (
          <div
            key={m.title}
            className={`p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-col justify-between space-y-2.5 sm:space-y-3 hover:shadow-sm transition-shadow ${
              m.isHero ? 'col-span-2 sm:col-span-1' : 'col-span-1'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] sm:text-xs font-bold text-slate-500 truncate">
                {m.title}
              </span>
              <div
                className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center border shrink-0 ${m.iconBg}`}
              >
                <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${m.iconColor}`} />
              </div>
            </div>

            <div>
              <div className="text-xl sm:text-2xl font-black text-[#0B1B3D] tracking-tight">
                {m.value}
              </div>
              <div className="flex items-center gap-1.5 mt-1 sm:mt-1.5 text-xs font-medium">
                {m.badge ? (
                  <span className="inline-flex items-center gap-0.5 text-[10px] sm:text-[11px] font-bold text-lime-800 bg-lime-50 border border-lime-200 rounded-md px-1.5 py-0.5">
                    <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-lime-700 shrink-0" />
                    <span>{m.badge}</span>
                  </span>
                ) : null}
                <span className="text-slate-400 sm:text-slate-500 text-[10px] sm:text-[11px] truncate">
                  {m.subtext}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
