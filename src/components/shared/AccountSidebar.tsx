'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Receipt,
  FolderOpen,
  ShoppingBag,
  Store,
  ExternalLink,
  Bot,
  LogOut,
  HelpCircle,
  CheckCircle2,
  X,
  BookOpen,
  Sparkles,
  User,
  ShieldCheck,
  PanelLeftClose,
  PanelLeftOpen,
  Wallet,
  PenSquare,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useDashboardNav } from '@/context/DashboardNavContext';
import { Logo } from '@/components/shared/Logo';
import { OpenStoreModal } from '@/components/modals/OpenStoreModal';
import { DEFAULT_AVATAR_URL } from '@/lib/defaultAvatar';
import { getProfileCompletion } from '@/lib/profileCompletion';
import { MIN_WITHDRAW_AMOUNT } from '@/lib/withdrawals';
import {
  useGetDashboardOverviewQuery,
  useGetMyProfileQuery,
} from '@/store/api/endpoints';

export const AccountSidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoggedIn, logout } = useAuth();
  const { data: overview } = useGetDashboardOverviewQuery(undefined, {
    skip: !isLoggedIn,
  });
  const { data: liveProfile } = useGetMyProfileQuery(undefined, {
    skip: !isLoggedIn,
  });
  const {
    isMobileSidebarOpen,
    closeMobileSidebar,
    isDesktopSidebarCollapsed,
    toggleDesktopSidebar,
  } = useDashboardNav();
  const [isStoreModalOpen, setIsStoreModalOpen] = useState(false);

  const currentUser = user;
  const hasStore = Boolean(currentUser?.has_store);
  const completion = getProfileCompletion(currentUser);
  const completionPct =
    liveProfile?.profile_completion?.percentage ??
    overview?.profile_completion_percentage ??
    completion.percentage;
  const isProfileComplete = completionPct === 100;

  const totalSellingAmount = overview?.total_earnings ?? 0;
  const availableBalance = overview?.wallet_balance ?? 0;
  const uploadedNotesCount = overview?.total_notes_count ?? 0;
  const purchasedNotesCount = overview?.purchased_notes_count ?? 0;

  // Unified Workspace & Seller Navigation for all students and creators
  const workspaceNavItems: Array<{
    title: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    badge: string | null;
    badgeStyle?: string;
  }> = [
      {
        title: 'My Dashboard',
        href: '/account/dashboard',
        icon: LayoutDashboard,
        badge: null,
      },
      {
        title: 'Profile & Store Settings',
        href: '/account/profile',
        icon: User,
        badge: isProfileComplete ? '100%' : `${completionPct}%`,
        badgeStyle: isProfileComplete ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800',
      },
      {
        title: 'My Transactions',
        href: '/account/transactions',
        icon: Receipt,
        badge: `৳${totalSellingAmount.toLocaleString('en-US')}`,
      },
      {
        title: 'Withdraw',
        href: '/account/withdraw',
        icon: Wallet,
        badge: `৳${availableBalance.toLocaleString('en-US')}`,
        badgeStyle: availableBalance >= MIN_WITHDRAW_AMOUNT
          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
          : 'bg-slate-100 text-slate-600 border border-slate-200',
      },
      {
        title: 'My Resources',
        href: '/account/my-resources',
        icon: FolderOpen,
        badge: `${uploadedNotesCount}`,
      },
      {
        title: 'My Purchased Resources',
        href: '/account/my-purchases',
        icon: ShoppingBag,
        badge: `${purchasedNotesCount}`,
      },
      {
        title: 'Post A Blog',
        href: '/account/post-blog',
        icon: PenSquare,
        badge: null,
      },
    ];

  const handleLogout = () => {
    closeMobileSidebar();
    logout();
    router.push('/login');
  };

  const avatarUrl =
    currentUser?.avatarUrl ||
    currentUser?.avatar ||
    DEFAULT_AVATAR_URL;

  // Reusable Sidebar Body Content
  const renderSidebarContent = (isMobile: boolean = false) => (
    <div className="flex flex-col h-full">
      {/* Mobile Drawer Top Bar with Brand & Close Button */}
      {isMobile && (
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <Logo variant="light" size="sm" showTagline={false} />
          <button
            onClick={closeMobileSidebar}
            className="p-1.5 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-200/80 transition-colors cursor-pointer"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* User Profile Summary */}
      <div className="p-5 border-b border-slate-100 bg-gradient-to-b from-slate-50/70 to-white relative">
        {/* Top-Right Corner Collapsible Button (Desktop) */}
        {!isMobile && (
          <button
            type="button"
            onClick={toggleDesktopSidebar}
            className="absolute top-3.5 right-3.5 hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-slate-400 hover:text-[#003366] hover:bg-slate-100 border border-slate-200/70 hover:border-slate-300 transition-all cursor-pointer shadow-2xs group"
            title="Collapse Sidebar"
            aria-label="Collapse Sidebar"
          >
            <PanelLeftClose className="w-4 h-4 text-slate-500 group-hover:text-[#003366] group-hover:-translate-x-0.5 transition-transform" />
          </button>
        )}

        <div className="flex items-center gap-3 pr-7">
          <div className="relative shrink-0">
            <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-slate-200 shadow-2xs">
              <Image
                src={avatarUrl}
                alt={currentUser?.name || 'Student'}
                width={44}
                height={44}
                className="w-full h-full object-cover"
              />
            </div>
            <span
              className="absolute bottom-0 right-0 w-3 h-3 bg-[#84CC16] border-2 border-white rounded-full shadow-2xs"
              title="Online"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <h4 className="text-sm font-black text-[#003366] truncate leading-tight">
                {currentUser?.name || 'Student'}
              </h4>
              {hasStore && (
                <span title="Verified Creator" className="inline-flex shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#84CC16]" />
                </span>
              )}
            </div>
            <p className="text-xs font-bold text-slate-500 truncate mt-0.5">
              {hasStore
                ? currentUser?.storeName || currentUser?.store_info?.name
                : 'Student Learning Hub'}
            </p>
            <span className="text-[10px] text-slate-400 font-medium truncate block">
              {currentUser?.university || 'NotoLoop'}{currentUser?.department ? ` • ${currentUser.department}` : ''}
            </span>
          </div>
        </div>

        {/* Store Quick Switcher / Status Pill */}
        <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          {isProfileComplete ? (
            <>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-lime-50 text-lime-800 border border-lime-200">
                <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16]" />
                <span>Active Seller</span>
              </span>

              <Link
                href={`/stores/${currentUser?.username || ''}`}
                onClick={isMobile ? closeMobileSidebar : undefined}
                className="text-xs font-bold text-slate-500 hover:text-[#003366] flex items-center gap-1 transition-colors"
              >
                <Store className="w-3.5 h-3.5 text-[#84CC16]" />
                <span>View Store</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/account/profile"
                onClick={isMobile ? closeMobileSidebar : undefined}
                className="inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                <span>Profile {completionPct}%</span>
              </Link>

              <Link
                href="/account/profile"
                onClick={isMobile ? closeMobileSidebar : undefined}
                className="text-xs font-bold text-[#003366] hover:text-[#84CC16] flex items-center gap-1 transition-colors"
              >
                <span>Complete →</span>
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Main Navigation Menu */}
      <div className="flex-1 p-3.5 space-y-6 overflow-y-auto">
        <div className="space-y-1">
          <p className="px-3 pb-1.5 text-[10px] font-black uppercase tracking-wider text-slate-400">
            Workspace &amp; Seller
          </p>

          {workspaceNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={isMobile ? closeMobileSidebar : undefined}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 group ${isActive
                  ? 'bg-[#003366] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#003366] hover:bg-slate-100/80'
                  }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-colors ${isActive
                      ? 'text-[#84CC16]'
                      : 'text-slate-400 group-hover:text-[#003366]'
                      }`}
                  />
                  <span>{item.title}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[11px] font-mono px-2 py-0.5 rounded-full font-bold transition-colors ${isActive
                      ? 'bg-white/20 text-white'
                      : item.badgeStyle || 'bg-slate-100 text-slate-700 border border-slate-200 group-hover:border-slate-300'
                      }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Secondary Quick Tools */}
        <div className="space-y-1">
          <p className="px-3 pb-1.5 text-[10px] font-black uppercase tracking-wider text-slate-400">
            Quick Tools
          </p>
          {/* <Link
            href="/ai-chat"
            onClick={isMobile ? closeMobileSidebar : undefined}
            className="flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#003366] hover:bg-lime-50/80 transition-colors group"
          >
            <div className="flex items-center gap-2.5">
              <div className="relative w-5 h-5 rounded-full overflow-hidden shrink-0 shadow-2xs">
                <Image
                  src="/images/noto-ai-tutor.png"
                  alt="NotoAITutor"
                  width={20}
                  height={20}
                  className="w-full h-full object-cover"
                />
              </div>
              <span>NotoAITutor 24/7</span>
            </div>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-lime-100 text-lime-800 border border-lime-200">
              AI
            </span>
          </Link> */}
          <Link
            href="/resources"
            onClick={isMobile ? closeMobileSidebar : undefined}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#003366] hover:bg-slate-100/80 transition-colors group"
          >
            <ShoppingBag className="w-4 h-4 text-slate-400 group-hover:text-[#003366]" />
            <span>Browse Marketplace</span>
          </Link>
        </div>
      </div>

      {/* Prominent Footer Section */}
      <div className="p-3.5 border-t border-slate-100 space-y-2.5 bg-white shrink-0">
        {/* Seller & Student Support Card */}
        <Link
          href="/contact"
          onClick={isMobile ? closeMobileSidebar : undefined}
          className="block p-3 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/80 hover:border-[#84CC16] text-xs space-y-1 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between gap-1.5 font-bold text-[#003366] text-[11px]">
            <span className="flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-[#84CC16]" />
              <span>Creator &amp; Student Support</span>
            </span>
            <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-[#003366] transition-colors shrink-0" />
          </div>
          <p className="text-[10px] text-slate-500 leading-relaxed">
            Any support assistance 24/7.
          </p>
        </Link>

        {/* Clean Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 text-xs font-bold transition-all cursor-pointer shadow-2xs"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. Desktop Sticky Left Sidebar (Visible on lg: and up with smooth animated collapse) */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] bg-white border-r border-slate-200/90 z-20 transition-all duration-300 ease-in-out ${isDesktopSidebarCollapsed
          ? 'w-0 -translate-x-full opacity-0 pointer-events-none border-r-0 overflow-hidden'
          : 'w-72 translate-x-0 opacity-100 overflow-y-auto'
          }`}
      >
        <div className="w-72 h-full flex flex-col shrink-0">
          {renderSidebarContent(false)}
        </div>
      </aside>

      {/* Floating Expand Sidebar Button when desktop sidebar is collapsed */}
      {isDesktopSidebarCollapsed && (
        <button
          type="button"
          onClick={toggleDesktopSidebar}
          className="hidden lg:flex items-center gap-2 fixed top-20 left-4 z-40 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 hover:border-[#84CC16] shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-[#84CC16]/20 text-[#003366] text-xs font-bold transition-all duration-200 hover:scale-105 cursor-pointer backdrop-blur-md animate-in fade-in slide-in-from-left duration-300 group"
          title="Expand Sidebar (Show full navigation)"
          aria-label="Expand Sidebar"
        >
          <PanelLeftOpen className="w-4 h-4 text-[#84CC16] group-hover:scale-110 transition-transform" />
          <span className="font-extrabold tracking-tight">Show Sidebar</span>
        </button>
      )}

      {/* 2. Mobile & Tablet Slide-in Drawer Overlay (Visible when toggled on < lg) */}
      {isMobileSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#00172E]/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
            onClick={closeMobileSidebar}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <div className="relative w-80 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200 overflow-hidden">
            {renderSidebarContent(true)}
          </div>
        </div>
      )}

      {/* 3. Open Store Modal */}
      <OpenStoreModal
        isOpen={isStoreModalOpen}
        onClose={() => setIsStoreModalOpen(false)}
      />
    </>
  );
};
