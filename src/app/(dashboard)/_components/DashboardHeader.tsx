'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Bot,
  LogOut,
  Menu,
  ChevronDown,
  User,
  LayoutDashboard,
  Store,
  FolderOpen,
  BookOpen,
  Receipt,
  CheckCircle2,
  KeyRound,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { DEFAULT_AVATAR_URL } from '@/lib/defaultAvatar';
import { useDashboardNav } from '@/context/DashboardNavContext';
import { Logo } from '@/components/shared/Logo';
import { getProfileCompletion } from '@/lib/profileCompletion';

export const DashboardHeader: React.FC = () => {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { toggleMobileSidebar } = useDashboardNav();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const completion = getProfileCompletion(user);
  const hasStore = Boolean(user?.has_store);
  const avatarUrl =
    user?.avatarUrl ||
    user?.avatar ||
    DEFAULT_AVATAR_URL;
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
        {completion.isComplete ? (
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-lime-50 text-lime-800 border border-lime-200">
            <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16]" />
            <span>Student Dashboard</span>
          </span>
        ) : (
          <Link
            href="/account/profile"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span>Profile Incomplete ({completion.percentage}%)</span>
          </Link>
        )}
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <span
          aria-disabled="true"
          title="NotoAITutor is coming soon"
          className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#003366] text-white text-xs font-bold shadow-xs border border-[#84CC16]/40 cursor-default select-none"
        >
          <div className="relative w-5 h-5 rounded-full overflow-hidden shrink-0 shadow-2xs">
            <Image
              src="/images/noto-ai-tutor.png"
              alt="NotoAITutor"
              width={20}
              height={20}
              className="w-full h-full object-cover"
            />
          </div>
          <span>NotoAITutor</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-300/20 text-amber-200 border border-amber-300/40">
            Coming soon
          </span>
        </span>

        <Link
          href="/resources"
          className="hidden sm:inline-flex text-xs font-bold text-slate-600 hover:text-[#003366] hover:bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
        >
          Browse Notes
        </Link>

        {/* User Profile Dropdown */}
        <div className="relative pl-2 border-l border-slate-200" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-full hover:bg-slate-50 border border-slate-200 transition-all cursor-pointer group"
            aria-expanded={dropdownOpen}
          >
            <div className="relative w-8 h-8 rounded-full border-2 border-[#84CC16] shrink-0 overflow-hidden shadow-2xs">
              <Image
                src={avatarUrl}
                alt={displayName}
                fill
                sizes="32px"
                className="object-cover rounded-full"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#84CC16] border-2 border-white rounded-full" />
            </div>

            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-bold text-[#003366] leading-tight group-hover:text-[#84CC16] transition-colors">
                {displayName}
              </span>
              <span className="text-[10px] text-slate-400 font-medium leading-none">
                {completion.isComplete ? 'Verified Seller' : `Profile ${completion.percentage}%`}
              </span>
            </div>

            <ChevronDown
              className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 group-hover:text-[#003366] ${
                dropdownOpen ? 'rotate-180 text-[#84CC16]' : ''
              }`}
            />
          </button>

          {/* Profile Dropdown Menu */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-1.5rem)] rounded-2xl bg-white border border-slate-200 shadow-2xl py-2 text-slate-800 z-50 animate-in fade-in zoom-in-95 duration-150">
              {/* User Info Header */}
              <div className="px-4 py-3 border-b border-slate-100 bg-gradient-to-b from-slate-50/70 to-white">
                <div className="flex items-center gap-2.5">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#84CC16] shrink-0 shadow-2xs">
                    <Image
                      src={avatarUrl}
                      alt={displayName}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {displayName}
                      </p>
                      {completion.isComplete && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#84CC16] fill-emerald-50 shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-[#009CD4] font-medium truncate">
                      @{user?.username || 'user'}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">
                      {user?.university || 'North South University'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="py-1.5">
                {/* 1. My Profile (View and Edit) */}
                <Link
                  href="/account/profile"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#003366] transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <User className="w-4 h-4 text-[#009CD4]" />
                    <span>My Profile</span>
                  </div>
                  <span className="text-[10px] font-bold text-[#65A30D] bg-lime-50 px-2 py-0.5 rounded-md border border-lime-200 group-hover:bg-lime-100 transition-colors">
                    View &amp; Edit
                  </span>
                </Link>

                {/* 2. My Dashboard */}
                <Link
                  href="/account/dashboard"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#003366] transition-colors"
                >
                  <LayoutDashboard className="w-4 h-4 text-slate-500" />
                  <span>My Dashboard</span>
                </Link>

                {/* 3. My Public Store (if store exists) */}
                {hasStore && (
                  <Link
                    href={`/stores/${user?.username || 'sarah_cse'}`}
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#003366] transition-colors"
                  >
                    <Store className="w-4 h-4 text-[#84CC16]" />
                    <span>View Public Store</span>
                  </Link>
                )}

                {/* 4. My Uploaded Notes */}
                <Link
                  href="/account/my-resources"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#003366] transition-colors"
                >
                  <FolderOpen className="w-4 h-4 text-emerald-600" />
                  <span>My Uploaded Notes</span>
                </Link>

                {/* 5. My Purchased Notes */}
                <Link
                  href="/account/my-purchases"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#003366] transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-indigo-500" />
                  <span>My Purchased Notes</span>
                </Link>

                {/* 6. Transactions & Payouts */}
                <Link
                  href="/account/transactions"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#003366] transition-colors"
                >
                  <Receipt className="w-4 h-4 text-amber-500" />
                  <span>Transactions &amp; Payouts</span>
                </Link>

                {/* 7. Change Password */}
                <Link
                  href="/account/change-password"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#003366] transition-colors"
                >
                  <KeyRound className="w-4 h-4 text-[#003366]" />
                  <span>Change Password</span>
                </Link>
              </div>

              {/* Logout Button */}
              <div className="pt-1 mt-1 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setDropdownOpen(false);
                    handleLogout();
                  }}
                  className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors text-left cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
