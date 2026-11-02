import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Compass,
  Bot,
  Users,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Star,
  Sparkles,
  CheckCircle2,
  FileText,
  Zap,
} from 'lucide-react';
import { HeroSearchInput } from './HeroSearchInput';

export const HeroSection: React.FC = () => {
  const quickNavCards = [
    {
      title: 'Explore Notes',
      subtitle: '1,200+ verified courses',
      icon: Compass,
      href: '/resources',
      iconBg: 'bg-[#84CC16]/20 text-[#8BD81B] border border-[#84CC16]/30',
      badge: 'All Unis',
    },
    {
      title: 'NotoAITutor',
      subtitle: '24/7 AI exam companion',
      icon: Bot,
      href: '/ai-chat',
      iconBg: 'bg-[#009CD4]/20 text-[#009CD4] border border-[#009CD4]/30',
      badge: 'Instant AI',
    },
    {
      title: 'Student Community',
      subtitle: 'Peer Q&A & lobbies',
      icon: Users,
      href: '/community',
      iconBg: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
      badge: 'Active Q&A',
    },
    {
      title: 'Academic Blog',
      subtitle: 'Midterm secrets & tips',
      icon: BookOpen,
      href: '/blog',
      iconBg: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
      badge: 'Guides',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#002244] via-[#001D38] to-[#00172E] text-white pt-8 pb-16 lg:pt-14 lg:pb-20 transition-colors">
      {/* Background ambient lighting glows extracted from logo */}
      <div className="absolute top-0 right-1/4 -translate-y-12 w-96 h-96 bg-[#84CC16]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-[#009CD4]/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-10 right-10 w-96 h-96 bg-[#8BD81B]/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Subtle modern geometric background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headlines, Search, and Feature Cards */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            {/* Tagline Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#001F3F] border border-[#003366] shadow-md shadow-black/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8BD81B] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#84CC16]" />
              </span>
              <span className="text-xs font-bold text-slate-200">
                Bangladesh&apos;s #1 Student Resource Marketplace ·{' '}
                <span className="text-[#8BD81B]">empowering students</span>
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white">
                Find your <span className="text-white">people.</span>
                <br />
                Find your{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8BD81B] via-[#009CD4] to-[#38BDF8]">
                  resources.
                </span>
              </h1>
              <p className="text-slate-300 text-base sm:text-lg max-w-xl font-normal leading-relaxed pt-1">
                Study with students who have already been there. Buy, sell, and
                exchange verified lecture notes, exam guides, formula sheets,
                and practice midterms from senior Dean&apos;s Listers.
              </p>
            </div>

            {/* Search Input Bar with Quick Tags */}
            <div className="pt-1">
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
                    className="group relative flex flex-col p-3.5 rounded-2xl bg-[#001F3F]/85 hover:bg-[#002B52] border border-[#003366] hover:border-[#8BD81B]/60 transition-all duration-200 shadow-xl cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${card.iconBg} group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-[#8BD81B] transition-colors">
                        {card.badge}
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-white group-hover:text-[#8BD81B] transition-colors">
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

          {/* Right Column: Unique 3D Layered Student Resource Deck */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="relative w-full max-w-md sm:max-w-lg aspect-square flex items-center justify-center">
              {/* Outer Glow Ring */}
              <div className="absolute inset-2 rounded-3xl bg-gradient-to-tr from-[#84CC16]/20 via-[#009CD4]/25 to-transparent blur-3xl" />

              {/* FLOATING CARD 1 (Top-Right): Live NotoAITutor Prediction Pill */}
              <div className="absolute -top-4 -right-2 sm:-right-4 z-30 max-w-[220px] rounded-2xl bg-[#001F3F]/95 backdrop-blur-md border border-[#009CD4]/50 p-3 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-[#009CD4] to-[#84CC16] p-0.5 flex items-center justify-center">
                    <Bot className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-[10px] font-extrabold text-[#8BD81B] uppercase tracking-wide">
                    NotoAITutor Insight
                  </span>
                </div>
                <p className="text-[11px] text-slate-200 leading-snug">
                  &ldquo;80% of CSE110 midterms test recursion &amp; pointer trace!&rdquo;
                </p>
              </div>

              {/* MAIN CENTER CARD: Verified Note Showcase Card */}
              <div className="relative z-20 w-full max-w-sm rounded-3xl bg-white text-slate-900 border border-slate-200 p-5 shadow-2xl shadow-black/50 transform hover:-translate-y-1 transition-transform duration-300">
                {/* Note Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-sky-100 text-[#003366] font-extrabold text-xs">
                      NSU
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-semibold text-[11px]">
                      CSE110
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>4.9</span>
                    <span className="text-slate-400 text-[10px] font-normal">(87)</span>
                  </div>
                </div>

                {/* Note Title & Author */}
                <div className="py-3">
                  <h3 className="font-extrabold text-base text-[#003366] leading-tight line-clamp-1">
                    NSU CSE110 Complete Notes
                  </h3>
                  <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-[#84CC16] flex items-center justify-center font-bold text-[10px]">
                      ST
                    </div>
                    <span>By Sarah Tasnim</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-[#84CC16]" />
                  </div>
                </div>

                {/* Document Preview Box with Page Count & Watermark */}
                <div className="relative rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2 overflow-hidden">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center gap-1 font-semibold text-slate-700">
                      <FileText className="w-3.5 h-3.5 text-[#009CD4]" />
                      87 Hand-Written Pages
                    </span>
                    <span className="text-[10px] font-mono text-[#84CC16] font-bold">
                      PDF Preview
                    </span>
                  </div>

                  {/* Mock content lines */}
                  <div className="space-y-1.5 py-1">
                    <div className="h-2.5 w-3/4 rounded bg-slate-200" />
                    <div className="h-2 w-full rounded bg-slate-200/70" />
                    <div className="h-2 w-5/6 rounded bg-slate-200/50" />
                  </div>

                  {/* Watermark Tag */}
                  <div className="pt-1 flex items-center justify-between text-[10px] text-slate-400">
                    <span>Includes 2022-2025 Midterms Solved</span>
                    <span className="font-bold text-[#003366]">NotoLoop Verified</span>
                  </div>
                </div>

                {/* Pricing & CTA Row */}
                <div className="pt-4 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 line-through mr-1.5 font-mono">
                      ৳150
                    </span>
                    <span className="text-2xl font-black text-[#003366] font-mono">
                      ৳99
                    </span>
                  </div>
                  <Link
                    href="/resources/nsu-cse110-complete-notes"
                    className="px-4 py-2 rounded-xl bg-[#003366] hover:bg-[#002244] text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer border border-[#8BD81B]/60"
                  >
                    <span>View Note</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8BD81B]" />
                  </Link>
                </div>
              </div>

              {/* FLOATING CARD 2 (Bottom-Left): Real Payout Proof Badge */}
              <div className="absolute -bottom-4 -left-2 sm:-left-4 z-30 rounded-2xl bg-[#001F3F]/95 backdrop-blur-md border border-[#8BD81B]/40 p-3 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-[#8BD81B] flex items-center justify-center font-bold">
                    <CheckCircle2 className="w-4 h-4 text-[#8BD81B]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white flex items-center gap-1">
                      <span>Ahmed R. received ৳3,450</span>
                    </p>
                    <p className="text-[10px] text-slate-300">
                      Direct bKash Payout · CSE215 Notes
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
