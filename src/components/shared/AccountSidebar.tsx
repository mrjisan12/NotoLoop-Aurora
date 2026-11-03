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
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useDashboardNav } from '@/context/DashboardNavContext';
import { CURRENT_USER } from '@/constants/mockData';
import { Logo } from '@/components/shared/Logo';
import { OpenStoreModal } from '@/components/modals/OpenStoreModal';

export const AccountSidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const { isMobileSidebarOpen, closeMobileSidebar } = useDashboardNav();
  const [isStoreModalOpen, setIsStoreModalOpen] = useState(false);

  const currentUser = user || CURRENT_USER;
  const hasStore = Boolean(currentUser.has_store);

  // Student Navigation (Pure Student Mode)
  const studentNavItems = [
    {
      title: 'Dashboard Overview',
      href: '/account/dashboard',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      title: 'My Library / Purchases',
      href: '/account/my-purchases',
      icon: BookOpen,
      badge: `${currentUser.purchasedNotesCount || currentUser.metrics?.purchased_notes_count || 8}`,
    },
    {
      title: 'Order History',
      href: '/account/transactions',
      icon: Receipt,
      badge: `৳${(currentUser.metrics as any)?.total_spent || 950}`,
    },
    {
      title: 'NotoAITutor 24/7',
      href: '/ai-chat',
      icon: Bot,
      badge: 'AI',
    },
    {
      title: 'Browse Marketplace',
      href: '/resources',
      icon: ShoppingBag,
      badge: null,
    },
  ];

  // Seller & Student Workspace Navigation (Seller Mode)
  const sellerNavItems = [
    {
      title: 'Dashboard',
      href: '/account/dashboard',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      title: 'My Transactions',
      href: '/account/transactions',
      icon: Receipt,
      badge: '৳18.4k',
    },
    {
      title: 'My Resources',
      href: '/account/my-resources',
      icon: FolderOpen,
      badge: `${currentUser.uploadedNotesCount || 24}`,
    },
    {
      title: 'My Purchased Resources',
      href: '/account/my-purchases',
      icon: ShoppingBag,
      badge: `${currentUser.purchasedNotesCount || 12}`,
    },
  ];

  const handleLogout = () => {
    closeMobileSidebar();
    logout();
    router.push('/login');
  };

  const avatarUrl =
    currentUser.avatarUrl ||
    currentUser.avatar ||
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150';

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
      <div className="p-5 border-b border-slate-100 bg-gradient-to-b from-slate-50/70 to-white">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-slate-200 shadow-2xs">
              <Image
                src={avatarUrl}
                alt={currentUser.name}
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
                {currentUser.name}
              </h4>
              {hasStore && (
                <span title="Verified Creator" className="inline-flex shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#84CC16]" />
                </span>
              )}
            </div>
            <p className="text-xs font-bold text-slate-500 truncate mt-0.5">
              {hasStore
                ? currentUser.storeName || currentUser.store_info?.name
                : 'Student Learning Hub'}
            </p>
            <span className="text-[10px] text-slate-400 font-medium truncate block">
              {currentUser.university} • {currentUser.department}
            </span>
          </div>
        </div>

        {/* Store Quick Switcher / Status Pill */}
        <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          {hasStore ? (
            <>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-lime-50 text-lime-800 border border-lime-200">
                <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16]" />
                <span>Active Seller</span>
              </span>

              <Link
                href={`/stores/${currentUser.username || 'seller'}`}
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
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                <span>Student Learner</span>
              </span>

              <button
                type="button"
                onClick={() => {
                  if (isMobile) closeMobileSidebar();
                  setIsStoreModalOpen(true);
                }}
                className="text-xs font-bold text-[#003366] hover:text-[#84CC16] flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>+ Start Selling</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Navigation Menu */}
      <div className="flex-1 p-3.5 space-y-6 overflow-y-auto">
        {!hasStore ? (
          /* PURE STUDENT MENU */
          <div className="space-y-1">
            <p className="px-3 pb-1.5 text-[10px] font-black uppercase tracking-wider text-slate-400">
              My Learning
            </p>

            {studentNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={isMobile ? closeMobileSidebar : undefined}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 group ${
                    isActive
                      ? 'bg-[#003366] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#003366] hover:bg-slate-100/80'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        isActive
                          ? 'text-[#84CC16]'
                          : 'text-slate-400 group-hover:text-[#003366]'
                      }`}
                    />
                    <span>{item.title}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[11px] font-mono px-2 py-0.5 rounded-full font-bold transition-colors ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-100 text-slate-700 border border-slate-200 group-hover:border-slate-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ) : (
          /* SELLER & STUDENT MENU */
          <>
            <div className="space-y-1">
              <p className="px-3 pb-1.5 text-[10px] font-black uppercase tracking-wider text-slate-400">
                Workspace &amp; Seller
              </p>

              {sellerNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={isMobile ? closeMobileSidebar : undefined}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 group ${
                      isActive
                        ? 'bg-[#003366] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#003366] hover:bg-slate-100/80'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className={`w-4 h-4 transition-colors ${
                          isActive
                            ? 'text-[#84CC16]'
                            : 'text-slate-400 group-hover:text-[#003366]'
                        }`}
                      />
                      <span>{item.title}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={`text-[11px] font-mono px-2 py-0.5 rounded-full font-bold transition-colors ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-100 text-slate-700 border border-slate-200 group-hover:border-slate-300'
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
              <Link
                href="/ai-chat"
                onClick={isMobile ? closeMobileSidebar : undefined}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#003366] hover:bg-lime-50/80 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Bot className="w-4 h-4 text-[#84CC16]" />
                  <span>NotoAITutor 24/7</span>
                </div>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-lime-100 text-lime-800 border border-lime-200">
                  AI
                </span>
              </Link>
              <Link
                href="/resources"
                onClick={isMobile ? closeMobileSidebar : undefined}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#003366] hover:bg-slate-100/80 transition-colors group"
              >
                <ShoppingBag className="w-4 h-4 text-slate-400 group-hover:text-[#003366]" />
                <span>Browse Marketplace</span>
              </Link>
            </div>
          </>
        )}
      </div>

      {/* Prominent Footer Section */}
      <div className="p-3.5 border-t border-slate-100 space-y-2.5 bg-white shrink-0">
        {!hasStore ? (
          /* Student Mode Promo Widget */
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-lime-50/90 to-emerald-50/80 border border-lime-200 text-xs space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-[#003366]">
              <Sparkles className="w-3.5 h-3.5 text-[#84CC16]" />
              <span>Earn from Note Sales</span>
            </div>
            <p className="text-[10px] text-slate-600 leading-relaxed">
              Earn up to ৳15,000/month by selling your verified university notes.
            </p>
            <button
              onClick={() => {
                if (isMobile) closeMobileSidebar();
                setIsStoreModalOpen(true);
              }}
              className="w-full py-2 px-3 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
            >
              <span>🚀 Open Store</span>
            </button>
          </div>
        ) : (
          /* Seller Support Card */
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#003366] text-[11px]">
              <HelpCircle className="w-3.5 h-3.5 text-[#84CC16]" />
              <span>Seller Support</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Instant payout &amp; note verification assistance 24/7.
            </p>
          </div>
        )}

        {/* Clean Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 text-xs font-bold transition-all cursor-pointer shadow-2xs"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Logout of Account</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. Desktop Sticky Left Sidebar (Visible on lg: and up) */}
      <aside className="hidden lg:flex lg:w-72 bg-white border-r border-slate-200/90 flex-col shrink-0 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto z-20">
        {renderSidebarContent(false)}
      </aside>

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
