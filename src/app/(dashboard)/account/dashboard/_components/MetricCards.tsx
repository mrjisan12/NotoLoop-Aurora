import React from 'react';
import {
  TrendingUp,
  ShoppingBag,
  BookOpen,
  FolderOpen,
  ArrowUpRight,
  ArrowDownLeft,
  Coins,
} from 'lucide-react';
import { CURRENT_USER } from '@/constants/mockData';

export const MetricCards: React.FC = () => {
  const metrics = [
    {
      title: 'Total Selling Amount',
      value: `৳${CURRENT_USER.totalEarnings.toLocaleString('en-US')}`,
      subtext: '+28.4% from last month',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800/60',
    },
    {
      title: 'Total Buying Amount',
      value: `৳${CURRENT_USER.totalBuying.toLocaleString('en-US')}`,
      subtext: 'Spent on exam prep',
      trend: 'neutral',
      icon: ShoppingBag,
      color: 'text-indigo-600 dark:text-indigo-400',
      bg: 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800/60',
    },
    {
      title: 'Total Notes Sold',
      value: `${CURRENT_USER.totalNotesSold}`,
      subtext: 'Across 4 campuses',
      trend: 'up',
      icon: Coins,
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60',
    },
    {
      title: 'Uploaded Notes Count',
      value: `${CURRENT_USER.uploadedNotesCount}`,
      subtext: '22 Published, 2 Drafts',
      trend: 'neutral',
      icon: FolderOpen,
      color: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/60',
    },
    {
      title: 'Purchased Notes Count',
      value: `${CURRENT_USER.purchasedNotesCount}`,
      subtext: 'Available in library',
      trend: 'neutral',
      icon: BookOpen,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800/60',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {metrics.map((m) => {
        const Icon = m.icon;
        return (
          <div
            key={m.title}
            className={`p-5 rounded-2xl bg-white dark:bg-[#13112c] border border-slate-200/90 dark:border-purple-900/30 shadow-sm flex flex-col justify-between space-y-3 hover:shadow-md transition-shadow`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {m.title}
              </span>
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center border ${m.bg}`}
              >
                <Icon className={`w-4 h-4 ${m.color}`} />
              </div>
            </div>

            <div>
              <div className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {m.value}
              </div>
              <div className="flex items-center gap-1 mt-1 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                {m.trend === 'up' && (
                  <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                )}
                <span>{m.subtext}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

