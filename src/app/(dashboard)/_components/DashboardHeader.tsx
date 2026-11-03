'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Bot, LogOut, Menu, Sparkles, BookOpen } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useDashboardNav } from '@/context/DashboardNavContext';
import { Logo } from '@/components/shared/Logo';

export const DashboardHeader: React.FC = () => {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { toggleMobileSidebar } = useDashboardNav();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const hasStore = Boolean(user?.has_store);
  const avatarUrl =
    user?.avatarUrl ||
    user?.avatar ||
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150';
  const displayName = user?.name || 'User';

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-3.5 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
      <div className="flex items-center gap-2.5 sm:gap-4">
        {/* Mobile & Tablet Hamburger Menu Toggle */}
        <button
          type="button"
          onClick={toggleMobileSidebar}
          className="lg:hidden p-2 -ml-1.5 rounded-xl text-slate-700 hover:text-[#003366] hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Open Workspace Navigation"
        >
          <Menu className="w-5 h-5 text-slate-700" />
        </button>

        <Logo variant="light" size="sm" showTagline={false} />

        {/* Dynamic Workspace Badge */}
        {hasStore ? (
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-lime-50 text-lime-800 border border-lime-200">
            <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16]" />
            <span>Student &amp; Seller Workspace</span>
          </span>
        ) : (
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
            <span>Student Learning Hub</span>
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Link
          href="/ai-chat"
          className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold shadow-xs transition-all border border-[#84CC16]/40"
        >
          <Bot className="w-4 h-4 text-[#84CC16]" />
          <span>NotoAITutor</span>
        </Link>

        <Link
          href="/resources"
          className="hidden sm:inline-flex text-xs font-bold text-slate-600 hover:text-[#003366] hover:bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
        >
          Browse Notes
        </Link>

        {/* User preview and Direct Logout button */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
          <div className="flex items-center gap-2">
            <div className="relative w-8 h-8 rounded-full border border-slate-200 shrink-0 overflow-hidden">
              <Image
                src={avatarUrl}
                alt={displayName}
                fill
                sizes="32px"
                className="object-cover rounded-full"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-[#84CC16] border-2 border-white rounded-full" />
            </div>

            <div className="hidden md:flex flex-col">
              <span className="text-xs font-bold text-[#003366] leading-tight">
                {displayName}
              </span>
              <span className="text-[10px] text-slate-400 font-medium">
                {hasStore ? 'Verified Seller' : 'Student Member'}
              </span>
            </div>

            {/* Role Pill */}
            {hasStore ? (
              <span className="hidden sm:inline-flex text-[10px] font-bold px-2 py-0.5 rounded-md bg-lime-50 text-lime-800 border border-lime-200">
                Seller
              </span>
            ) : (
              <span className="hidden sm:inline-flex text-[10px] font-bold px-2 py-0.5 rounded-md bg-sky-50 text-sky-800 border border-sky-200">
                Student
              </span>
            )}
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 text-xs font-bold transition-all cursor-pointer shadow-2xs"
            title="Log out of Notoloop"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden xs:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};
