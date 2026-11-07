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
  Trophy,
  Flame,
  Quote,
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


          </div>

          {/* Right Column: Glowy Glassy Top Rated Note Showcase Deck */}
          <div className="lg:col-span-5 flex justify-center items-center relative py-6">
            <div className="relative w-full max-w-[420px] sm:max-w-[440px]">
              {/* Vibrant Ambient Lemon & Cyan Glow Auras (Glows behind the glass against the Navy canvas) */}
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-[#84CC16]/25 rounded-full blur-[80px] pointer-events-none animate-pulse" />
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-[#009CD4]/30 rounded-full blur-[90px] pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#8BD81B]/20 rounded-full blur-[100px] pointer-events-none" />

              {/* Floating Decorative Glass Badge 1: Top Rated (Top Right) */}
              <div className="absolute -top-4 -right-2 sm:-right-4 z-30 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#002244]/90 backdrop-blur-md border border-[#8BD81B]/50 shadow-lg shadow-black/30">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8BD81B] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#84CC16]" />
                </span>
                <span className="text-[11px] font-extrabold text-white flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>4.9</span>
                  <span className="text-slate-300 font-normal">(140+ reviews)</span>
                </span>
              </div>

              {/* Floating Decorative Glass Badge 2: Best Student Feedback (Bottom Left) */}
              <div className="absolute -bottom-4 -left-2 sm:-left-4 z-30 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#002244]/90 backdrop-blur-md border border-[#8BD81B]/50 shadow-lg shadow-black/30">
                <Flame className="w-3.5 h-3.5 text-[#8BD81B]" />
                <span className="text-[11px] font-extrabold text-white">
                  450+ Copies Sold · <span className="text-[#8BD81B]">98% Ace Rate</span>
                </span>
              </div>

              {/* Outer Frosted Glass Container with Glowing Gradient Rim */}
              <div className="relative z-20 p-1.5 sm:p-2 rounded-[32px] bg-gradient-to-br from-[#8BD81B]/40 via-white/20 to-[#009CD4]/40 backdrop-blur-2xl shadow-2xl shadow-[#84CC16]/20 transition-all duration-300 hover:shadow-[#84CC16]/30">
                {/* Main Glass Surface Card */}
                <div className="relative rounded-[26px] bg-white/95 backdrop-blur-xl p-5 sm:p-6 text-slate-900 border border-white/80 shadow-inner">
                  {/* Top Highlight Banner: #1 Top Rated Note */}
                  <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-slate-100">
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-50 via-lime-50 to-emerald-50 border border-[#84CC16]/50 shadow-2xs">
                      <Trophy className="w-3.5 h-3.5 text-[#65A30D]" />
                      <span className="text-[11px] font-black uppercase tracking-wider text-[#166534]">
                        #1 Top Rated Note
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-md bg-sky-50 text-[#003366] font-extrabold text-xs border border-sky-200">
                        NSU
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold text-xs border border-slate-200">
                        CSE110
                      </span>
                    </div>
                  </div>

                  {/* Note Title & Author */}
                  <div className="space-y-1 pb-3">
                    <h3 className="font-black text-lg sm:text-xl text-[#003366] leading-snug">
                      NSU CSE110 Complete Notes
                    </h3>

                    <div className="flex items-center gap-2 pt-0.5">
                      <div className="relative w-6 h-6 rounded-full overflow-hidden border border-[#84CC16] shrink-0">
                        <Image
                          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                          alt="Sarah Tasnim"
                          fill
                          sizes="24px"
                          className="object-cover"
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-800">
                        By Sarah Tasnim
                      </span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#84CC16] fill-emerald-50" />
                      <span className="text-[10px] text-slate-400 font-medium">
                        · Dean&apos;s List (CGPA 3.96)
                      </span>
                    </div>
                  </div>

                  {/* Document Preview Box (Glassy Paper View with Live Watermark) */}
                  <div className="relative rounded-2xl bg-gradient-to-b from-slate-50 to-emerald-50/20 border border-slate-200/90 p-4 space-y-2.5 overflow-hidden shadow-xs">
                    {/* Header of paper preview */}
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="flex items-center gap-1.5 font-bold text-slate-800">
                        <FileText className="w-3.5 h-3.5 text-[#009CD4]" />
                        <span>87 Hand-Written Pages</span>
                      </span>
                      <span className="text-[10px] font-mono text-[#15803D] font-extrabold px-2 py-0.5 rounded bg-[#8BD81B]/20 border border-[#8BD81B]/40">
                        PDF Preview
                      </span>
                    </div>

                    {/* Mock syllabus notes content */}
                    <div className="space-y-1.5 py-1">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16]" />
                        <span className="text-[11px] font-medium text-slate-600 truncate">
                          Ch 1-12: Pointers, Dynamic Memory, Arrays &amp; Recursion
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#009CD4]" />
                        <span className="text-[11px] font-medium text-slate-600 truncate">
                          Step-by-step trace tables &amp; 2022-2025 Midterms Solved
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        <span className="text-[11px] font-medium text-slate-600 truncate">
                          Final Exam Cheat Sheet &amp; Past Question Breakdown
                        </span>
                      </div>
                    </div>

                    {/* Watermark & Verified Footer */}
                    <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between text-[10px]">
                      <span className="font-semibold text-slate-500">
                        Includes 2022-2025 Solved Finals
                      </span>
                      <span className="font-black text-[#003366] flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#84CC16]" />
                        <span>NotoLoop Verified</span>
                      </span>
                    </div>
                  </div>

                  {/* Student Testimonial Snippet */}
                  <div className="mt-3 px-3 py-2 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2">
                    <Quote className="w-3.5 h-3.5 text-[#84CC16] shrink-0" />
                    <p className="text-[11px] text-slate-600 italic truncate">
                      &ldquo;Aced my CSE110 midterm with this. The trace tables were 1:1!&rdquo;
                      <span className="font-bold not-italic text-[#003366] ml-1">
                        — Fahim R. (Grade: A)
                      </span>
                    </p>
                  </div>

                  {/* Pricing & CTA Row */}
                  <div className="pt-4 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-slate-400 line-through font-mono">
                          ৳150
                        </span>
                        <span className="px-1.5 py-0.2 rounded text-[10px] font-extrabold bg-[#8BD81B]/25 text-[#15803D]">
                          -34%
                        </span>
                      </div>
                      <div className="text-2xl sm:text-3xl font-black text-[#003366] font-mono leading-none pt-0.5">
                        ৳99
                      </div>
                    </div>

                    <Link
                      href="/resources/nsu-cse110-complete-notes"
                      className="px-5 py-2.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md shadow-[#003366]/30 border-2 border-[#8BD81B] hover:shadow-lg hover:shadow-[#8BD81B]/30 hover:scale-[1.02] active:scale-95 cursor-pointer"
                    >
                      <span>View Note</span>
                      <ArrowRight className="w-4 h-4 text-[#8BD81B]" />
                    </Link>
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
