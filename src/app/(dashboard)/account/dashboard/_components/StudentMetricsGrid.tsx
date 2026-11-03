'use client';

import React from 'react';
import { BookOpen, Wallet, Bookmark, Sparkles } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export const StudentMetricsGrid: React.FC = () => {
  const { user } = useAuth();

  const metrics = user?.metrics;
  const purchasedCount =
    user?.purchasedNotesCount ?? metrics?.purchased_notes_count ?? 8;
  const totalSpent = metrics?.total_spent ?? 950;
  const savedCount = metrics?.saved_items_count ?? 14;
  const aiSessions = metrics?.ai_tutor_sessions ?? 32;

  const cards = [
    {
      title: 'Purchased Library',
      value: `${purchasedCount} Notes Available`,
      subtext: 'Lifetime unlocked in library',
      icon: BookOpen,
      iconColor: 'text-[#0284C7]',
      iconBg: 'bg-sky-50 border-sky-200',
    },
    {
      title: 'Total Spent',
      value: `৳${totalSpent.toLocaleString('en-US')}`,
      subtext: 'Invested in semester exams',
      icon: Wallet,
      iconColor: 'text-[#0B1B3D]',
      iconBg: 'bg-slate-100 border-slate-200',
    },
    {
      title: 'Saved / Bookmarked',
      value: `${savedCount} Resources`,
      subtext: 'Quick access study list',
      icon: Bookmark,
      iconColor: 'text-lime-700',
      iconBg: 'bg-lime-50 border-lime-200',
    },
    {
      title: 'NotoAITutor Activity',
      value: `${aiSessions} Questions Solved`,
      subtext: '24/7 AI tutor assistance',
      icon: Sparkles,
      iconColor: 'text-[#003366]',
      iconBg: 'bg-indigo-50/70 border-indigo-200/80',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.title}
            className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-col justify-between space-y-3 hover:shadow-sm transition-shadow"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 truncate">
                {c.title}
              </span>
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center border shrink-0 ${c.iconBg}`}
              >
                <Icon className={`w-4 h-4 ${c.iconColor}`} />
              </div>
            </div>

            <div>
              <div className="text-xl sm:text-2xl font-black text-[#0B1B3D] tracking-tight">
                {c.value}
              </div>
              <p className="text-[11px] text-slate-400 mt-1 font-medium truncate">
                {c.subtext}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

