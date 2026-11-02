'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Sparkles, ShoppingBag, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { CURRENT_USER } from '@/constants/mockData';

export const DashboardHeader: React.FC = () => {
  const router = useRouter();
  const { user, logout } = useAuth();
  const currentUser = user || CURRENT_USER;

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <header className="h-16 bg-white dark:bg-[#0D0B21] border-b border-slate-200 dark:border-purple-900/30 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-slate-800 dark:text-white font-extrabold text-lg"
        >
          <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center text-white text-base">
            ∞
          </div>
          <span>
            Note<span className="text-purple-600">Loop</span>
          </span>
        </Link>
        <span className="hidden sm:inline text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
          Student &amp; Seller Workspace
        </span>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        <Link
          href="/ai-chat"
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 text-xs font-bold border border-purple-200 dark:border-purple-800"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-500" />
          <span>AI Study Room</span>
        </Link>

        <Link
          href="/resources"
          className="hidden sm:inline-flex text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-purple-600 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800"
        >
          Browse Marketplace
        </Link>

        {/* User preview and Direct Logout button */}
        <div className="flex items-center gap-2 pl-1 sm:pl-2 border-l border-slate-200 dark:border-slate-800">
          <div className="relative w-8 h-8 rounded-full overflow-hidden border border-purple-500/50 hidden sm:block">
            <Image
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              fill
              sizes="32px"
              className="object-cover"
            />
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-200 dark:border-rose-900/40 bg-rose-50/80 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/50 hover:text-rose-700 text-xs font-bold transition-all cursor-pointer shadow-sm"
            title="Log out of NoteLoop"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

