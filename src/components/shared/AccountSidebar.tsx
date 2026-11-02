'use client';

import React from 'react';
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
  Sparkles,
  LogOut,
  HelpCircle,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { CURRENT_USER } from '@/constants/mockData';

export const AccountSidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const currentUser = user || CURRENT_USER;

  const navigationItems = [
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
    logout();
    router.push('/login');
  };

  return (
    <aside className="w-full lg:w-72 bg-white dark:bg-[#13112c] border-r border-slate-200 dark:border-purple-900/30 flex flex-col shrink-0 min-h-[calc(100vh-4rem)]">
      {/* User Profile Summary */}
      <div className="p-6 border-b border-slate-100 dark:border-slate-800/80">
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <Image
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              width={48}
              height={48}
              className="w-12 h-12 rounded-full object-cover border-2 border-purple-500"
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-[#13112c] rounded-full" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {currentUser.name}
            </h4>
            <p className="text-xs text-purple-600 dark:text-purple-400 font-medium truncate">
              {currentUser.storeName}
            </p>
            <p className="text-[11px] text-slate-400 truncate">
              {currentUser.university} • {currentUser.department}
            </p>
          </div>
        </div>

        {/* View Public Store link */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <Link
            href={`/stores/${currentUser.username}`}
            className="text-xs text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 flex items-center gap-1.5 font-medium transition-colors"
          >
            <Store className="w-3.5 h-3.5 text-purple-500" />
            <span>View Public Store</span>
            <ExternalLink className="w-3 h-3 opacity-60" />
          </Link>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            Active Seller
          </span>
        </div>
      </div>

      {/* Main Navigation Menu */}
      <div className="flex-1 p-4 space-y-1">
        <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Account & Seller Panel
        </p>

        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-purple-950/30 hover:text-purple-600 dark:hover:text-purple-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-purple-500'}`} />
                <span>{item.title}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}

        {/* Secondary Links */}
        <div className="pt-5">
          <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Quick Tools
          </p>
          <Link
            href="/ai-chat"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/30 transition-colors font-medium"
          >
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span>Ask LoopAI Companion</span>
          </Link>
          <Link
            href="/resources"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-purple-950/30 transition-colors font-medium"
          >
            <ShoppingBag className="w-4 h-4 text-slate-400" />
            <span>Browse Marketplace</span>
          </Link>
        </div>
      </div>

      {/* Prominent Logout Button & Help Section */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-rose-200 dark:border-rose-900/40 bg-rose-50/60 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/50 hover:text-rose-700 text-xs font-bold transition-all cursor-pointer shadow-sm"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout of Account</span>
        </button>

        {/* Support Help */}
        <div className="p-3 rounded-xl bg-purple-50 dark:bg-[#181538] border border-purple-200 dark:border-purple-500/20 text-xs text-slate-600 dark:text-slate-300 space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-purple-700 dark:text-purple-400 text-[11px]">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Need seller help?</span>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400">
            Withdrawal or verification support: 24/7 online.
          </p>
        </div>
      </div>
    </aside>
  );
};
