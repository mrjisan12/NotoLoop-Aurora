'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ShoppingBag, Sparkles, FolderOpen, User } from 'lucide-react';

export const MobileNav: React.FC = () => {
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Marketplace', href: '/resources', icon: ShoppingBag },
    { name: 'LoopAI', href: '/ai-chat', icon: Sparkles, highlight: true },
    { name: 'Purchases', href: '/account/my-purchases', icon: FolderOpen },
    { name: 'Profile', href: '/account/dashboard', icon: User },
  ];

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0D0B21]/95 backdrop-blur-lg border-t border-purple-900/40 px-2 py-2 flex items-center justify-around shadow-2xl">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === '/'
            ? pathname === '/'
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.name}
            href={item.href}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
              item.highlight
                ? 'text-purple-400 font-bold'
                : isActive
                ? 'text-purple-400 font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {item.highlight ? (
              <div className="w-9 h-9 -mt-4 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-600/50 border-2 border-[#0D0B21]">
                <Icon className="w-4 h-4 animate-pulse" />
              </div>
            ) : (
              <Icon className="w-5 h-5 mb-0.5" />
            )}
            <span className="text-[10px] tracking-tight">{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
};

