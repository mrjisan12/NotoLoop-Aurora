'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Bot, ShoppingBag, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { CURRENT_USER } from '@/constants/mockData';
import { Logo } from '@/components/shared/Logo';

export const DashboardHeader: React.FC = () => {
  const router = useRouter();
  const { user, logout } = useAuth();
  const currentUser = user || CURRENT_USER;

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <Logo variant="light" size="sm" showTagline={false} />
        <span className="hidden sm:inline text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#84CC16] border border-emerald-200">
          Student &amp; Seller Workspace
        </span>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        <Link
          href="/ai-chat"
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#003366] text-white text-xs font-bold border border-[#8BD81B]/40 hover:border-[#8BD81B] shadow-xs"
        >
          <Bot className="w-3.5 h-3.5 text-[#8BD81B]" />
          <span>NotoAITutor</span>
        </Link>

        <Link
          href="/resources"
          className="hidden sm:inline-flex text-xs font-bold text-slate-700 hover:text-[#003366] px-3 py-1.5 rounded-xl border border-slate-200 hover:border-slate-300"
        >
          Browse Notes
        </Link>

        {/* User preview and Direct Logout button */}
        <div className="flex items-center gap-2 pl-1 sm:pl-2 border-l border-slate-200">
          <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#84CC16] hidden sm:block">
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
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs font-bold transition-all cursor-pointer shadow-2xs"
            title="Log out of Notoloop"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};
