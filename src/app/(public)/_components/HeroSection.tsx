import React from 'react';
import Link from 'next/link';
import { Compass, ShoppingBag, Sparkles, GraduationCap, ArrowRight, BookOpen, Layers } from 'lucide-react';
import { HeroSearchInput } from './HeroSearchInput';

export const HeroSection: React.FC = () => {
  const quickNavCards = [
    {
      title: 'Explore',
      subtitle: 'Browse all resources',
      icon: Compass,
      href: '/resources',
      iconBg: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
    },
    {
      title: 'Marketplace',
      subtitle: 'Buy & sell notes, books',
      icon: ShoppingBag,
      href: '/resources',
      iconBg: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
    },
    {
      title: 'AI',
      subtitle: 'Ask anything',
      icon: Sparkles,
      href: '/ai-chat',
      iconBg: 'bg-fuchsia-500/20 text-fuchsia-400 border border-fuchsia-500/30',
    },
    {
      title: 'Admission',
      subtitle: 'Get university guides',
      icon: GraduationCap,
      href: '/resources?type=Study+Guide',
      iconBg: 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#0D0B21] text-white pt-10 pb-16 lg:py-20">
      {/* Background radial aurora glow gradients */}
      <div className="absolute top-0 right-1/4 -translate-y-12 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-indigo-600/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-10 right-10 w-96 h-96 bg-fuchsia-600/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headlines & Search */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            {/* Country Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181538] border border-purple-500/30 shadow-sm shadow-purple-950/50">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-semibold text-purple-200">
                Bangladesh&apos;s Student Marketplace
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
                Find your <span className="text-white">people.</span>
                <br />
                Find your{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-300 to-indigo-300">
                  resources.
                </span>
              </h1>
              <p className="text-slate-300 text-base sm:text-lg max-w-xl font-normal pt-2">
                Study with students who have already been there. Verified notes, exam guides, formula sheets, and past papers from top seniors.
              </p>
            </div>

            {/* Search Input Bar */}
            <div className="pt-2">
              <HeroSearchInput />
            </div>

            {/* 4 Quick Navigation Feature Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {quickNavCards.map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.title}
                    href={card.href}
                    className="group relative flex flex-col p-3.5 rounded-2xl bg-[#141231]/80 hover:bg-[#1B1842] border border-purple-900/40 hover:border-purple-500/40 transition-all duration-200 shadow-lg shadow-black/20"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${card.iconBg} group-hover:scale-110 transition-transform`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-purple-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <span className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                      {card.title}
                    </span>
                    <span className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                      {card.subtitle}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right Column: Floating 3D Study Notes Graphic & Laptop Showcase */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="relative w-full max-w-md aspect-square sm:aspect-[4/3] lg:aspect-square flex items-center justify-center">
              {/* Outer decorative glowing ring */}
              <div className="absolute inset-4 rounded-3xl bg-gradient-to-tr from-purple-600/30 via-indigo-600/20 to-transparent blur-2xl" />

              {/* Main Isometric Visual Showcase Card */}
              <div className="relative w-full rounded-3xl bg-gradient-to-b from-[#181538] to-[#0F0D25] border border-purple-500/30 p-6 shadow-2xl shadow-purple-950/80 overflow-hidden">
                {/* Floating sticky note */}
                <div className="absolute -top-3 -right-3 transform rotate-6 bg-gradient-to-br from-amber-200 to-amber-300 text-slate-900 font-bold text-xs p-3.5 rounded-xl shadow-xl border border-amber-400/50 max-w-[170px] z-20 animate-bounce duration-1000">
                  <div className="text-[11px] font-extrabold uppercase tracking-tight text-amber-900">
                    Better Notes,
                  </div>
                  <div className="text-xs font-black text-purple-900">
                    Bigger Dreams ✨
                  </div>
                  <div className="text-[9px] text-amber-800/80 font-mono mt-1">
                    — NotoLoop
                  </div>
                </div>

                {/* Laptop / Screen mockup */}
                <div className="rounded-2xl bg-[#090818] border border-purple-500/40 p-4 shadow-inner space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-purple-900/40">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    </div>
                    <span className="text-[10px] font-mono text-purple-300">
                      CSE110_Midterm_Notes.pdf
                    </span>
                  </div>

                  {/* Isometric document pages */}
                  <div className="space-y-2 py-1">
                    <div className="h-3 w-3/4 rounded bg-purple-500/30" />
                    <div className="h-2 w-full rounded bg-slate-700/50" />
                    <div className="h-2 w-5/6 rounded bg-slate-700/40" />
                    <div className="h-2 w-2/3 rounded bg-slate-700/40" />
                  </div>

                  {/* Stacked books aesthetic visual */}
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <div className="p-2.5 rounded-xl bg-purple-900/30 border border-purple-500/30 text-xs">
                      <div className="flex items-center gap-1.5 text-purple-300 font-semibold mb-1">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Solved Papers</span>
                      </div>
                      <span className="text-[10px] text-slate-400">
                        2022-2026 Solved
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-indigo-900/30 border border-indigo-500/30 text-xs">
                      <div className="flex items-center gap-1.5 text-indigo-300 font-semibold mb-1">
                        <Layers className="w-3.5 h-3.5" />
                        <span>High-Yield</span>
                      </div>
                      <span className="text-[10px] text-slate-400">
                        Formula Sheets
                      </span>
                    </div>
                  </div>
                </div>

                {/* Live verified tag pill */}
                <div className="mt-4 flex items-center justify-between text-xs text-slate-400 pt-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-white font-medium text-xs">1,200+ students active</span>
                  </div>
                  <span className="font-semibold text-purple-400">8 Universities</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

