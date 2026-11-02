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
  Bot,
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
    <aside className="w-full lg:w-72 bg-white border-r border-slate-200 flex flex-col shrink-0 min-h-[calc(100vh-4rem)]">
      {/* User Profile Summary */}
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <Image
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              width={48}
              height={48}
              className="w-12 h-12 rounded-full object-cover border-2 border-[#84CC16]"
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#84CC16] border-2 border-white rounded-full" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold text-slate-900 truncate">
              {currentUser.name}
            </h4>
            <p className="text-xs text-[#009CD4] font-semibold truncate">
              {currentUser.storeName}
            </p>
            <p className="text-[11px] text-slate-400 truncate">
              {currentUser.university} • {currentUser.department}
            </p>
          </div>
        </div>

        {/* View Public Store link */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <Link
            href={`/stores/${currentUser.username}`}
            className="text-xs text-slate-600 hover:text-[#003366] flex items-center gap-1.5 font-medium transition-colors"
          >
            <Store className="w-3.5 h-3.5 text-[#84CC16]" />
            <span>View Public Store</span>
            <ExternalLink className="w-3 h-3 opacity-60" />
          </Link>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
            Active Seller
          </span>
        </div>
      </div>

      {/* Main Navigation Menu */}
      <div className="flex-1 p-4 space-y-1">
        <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Account &amp; Seller Panel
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
                  ? 'bg-[#003366] text-white shadow-xs font-bold border border-[#8BD81B]/40'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-[#003366]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? 'text-[#8BD81B]' : 'text-slate-400'
                  }`}
                />
                <span>{item.title}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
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
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-[#003366] hover:bg-emerald-50 transition-colors font-semibold"
          >
            <Bot className="w-4 h-4 text-[#84CC16]" />
            <span>NotoAITutor 24/7</span>
          </Link>
          <Link
            href="/resources"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-slate-600 hover:bg-slate-100 transition-colors font-medium"
          >
            <ShoppingBag className="w-4 h-4 text-slate-400" />
            <span>Browse Notes</span>
          </Link>
        </div>
      </div>

      {/* Prominent Logout Button & Help Section */}
      <div className="p-4 border-t border-slate-100 space-y-3">
        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-700 text-xs font-bold transition-all cursor-pointer shadow-xs"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout of Account</span>
        </button>

        {/* Support Help */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-[#003366] text-[11px]">
            <HelpCircle className="w-3.5 h-3.5 text-[#84CC16]" />
            <span>Need seller help?</span>
          </div>
          <p className="text-[10px] text-slate-500">
            Withdrawal or verification support: 24/7 online.
          </p>
        </div>
      </div>
    </aside>
  );
};
