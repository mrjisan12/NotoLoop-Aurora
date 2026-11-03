'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Receipt,
  FolderOpen,
  ShoppingBag,
  Menu,
} from 'lucide-react';
import { useDashboardNav } from '@/context/DashboardNavContext';

export const DashboardMobileNav: React.FC = () => {
  const pathname = usePathname();
  const { toggleMobileSidebar } = useDashboardNav();

  const navItems = [
    {
      name: 'Dashboard',
      href: '/account/dashboard',
      icon: LayoutDashboard,
    },
    {
      name: 'Sales',
      href: '/account/transactions',
      icon: Receipt,
    },
    {
      name: 'Resources',
      href: '/account/my-resources',
      icon: FolderOpen,
    },
    {
      name: 'Purchased',
      href: '/account/my-purchases',
      icon: ShoppingBag,
    },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 px-2 py-1.5 flex items-center justify-around shadow-xl">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.name}
            href={item.href}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${
              isActive
                ? 'text-[#003366] font-bold'
                : 'text-slate-500 hover:text-[#003366]'
            }`}
          >
            <div className="relative">
              <Icon
                className={`w-5 h-5 ${
                  isActive ? 'text-[#84CC16]' : 'text-slate-400'
                }`}
              />
              {isActive && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#84CC16] rounded-full" />
              )}
            </div>
            <span className="text-[10px] tracking-tight mt-1 font-medium">
              {item.name}
            </span>
          </Link>
        );
      })}

      {/* Menu / Drawer Toggle */}
      <button
        onClick={toggleMobileSidebar}
        className="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl text-slate-500 hover:text-[#003366] transition-all cursor-pointer"
        aria-label="Open Workspace Menu"
      >
        <Menu className="w-5 h-5 text-slate-400" />
        <span className="text-[10px] tracking-tight mt-1 font-medium">Menu</span>
      </button>
    </nav>
  );
};

