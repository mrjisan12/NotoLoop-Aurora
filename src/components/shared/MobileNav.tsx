'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, Bot, Users, User } from 'lucide-react';

export const MobileNav: React.FC = () => {
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Explore', href: '/resources', icon: Compass },
    { name: 'NotoAI', href: '/ai-chat', icon: Bot, highlight: true },
    { name: 'Community', href: '/community', icon: Users },
    { name: 'Profile', href: '/account/dashboard', icon: User },
  ];

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-t border-slate-200 px-2 py-2 flex items-center justify-around shadow-2xl">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === '/'
            ? pathname === '/'
            : pathname.startsWith(item.href);

        if (item.highlight) {
          return (
            <div
              key={item.name}
              aria-disabled="true"
              className="flex flex-col items-center justify-center py-1 px-2 rounded-xl text-[#003366] font-bold cursor-default select-none"
            >
              <div className="relative w-10 h-10 -mt-5 rounded-full bg-gradient-to-tr from-[#84CC16] via-[#8BD81B] to-[#009CD4] p-0.5 flex items-center justify-center shadow-lg shadow-emerald-500/30 border-2 border-white">
                <div className="w-full h-full bg-[#003366] rounded-full flex items-center justify-center text-white">
                  <Icon className="w-4 h-4 text-[#8BD81B]" />
                </div>
              </div>
              <span className="text-[10px] tracking-tight">{item.name}</span>
              <span className="text-[8px] leading-none px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 font-extrabold mt-0.5">
                Coming soon
              </span>
            </div>
          );
        }

        return (
          <Link
            key={item.name}
            href={item.href}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
              isActive
                ? 'text-[#84CC16] font-bold'
                : 'text-slate-500 hover:text-[#003366]'
            }`}
          >
            <Icon className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] tracking-tight">{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
};
