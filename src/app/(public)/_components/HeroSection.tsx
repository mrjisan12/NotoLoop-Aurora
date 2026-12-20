import React from 'react';
import Image from 'next/image';
import { Sparkles, Bot, FileText, CheckCircle2 } from 'lucide-react';
import { HeroSearchInput } from './HeroSearchInput';
import { HeroBannerActionButtons } from './HeroBannerActionButtons';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative z-30 bg-gradient-to-b from-[#002244] via-[#001D38] to-[#00172E] text-white pt-8 pb-16 lg:pt-14 lg:pb-20 transition-colors">
      {/* Decorative background layers clipped inside their own wrapper so search dropdown can overflow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Background ambient lighting glows extracted from logo */}
        <div className="absolute top-0 right-1/4 -translate-y-12 w-96 h-96 bg-[#84CC16]/15 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 left-10 w-80 h-80 bg-[#009CD4]/20 rounded-full blur-[130px]" />
        <div className="absolute -bottom-10 right-10 w-96 h-96 bg-[#8BD81B]/10 rounded-full blur-[150px]" />

        {/* Subtle modern geometric background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Headlines, Action Buttons, and Search */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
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
              <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-black tracking-tight leading-[1.1] text-white">
                Find your <span className="text-white">Resources.</span>
                <br />
                Learning through{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8BD81B] via-[#009CD4] to-[#38BDF8]">
                  Earning.
                </span>
              </h1>
              <p className="text-slate-300 text-base sm:text-lg max-w-xl font-normal leading-relaxed pt-1">
                Study with students who have already been there. Buy, sell, and
                exchange verified lecture notes, exam guides, formula sheets.
              </p>
            </div>

            {/* Action Buttons: Upload Notes & Create Notes */}
            <HeroBannerActionButtons />

            {/* Search Input Bar with Quick Tags */}
            <div className="pt-1">
              <HeroSearchInput />
            </div>
          </div>

          {/* Right Column: Hero Ambassadors Cutout with Floating Feature Cards */}
          <div className="lg:col-span-6 flex justify-center items-center relative py-4 lg:py-0">
            <div className="w-full max-w-[540px] flex flex-col gap-3 sm:block sm:relative sm:pt-14 sm:pb-14">
              {/* Vibrant Ambient Glow Auras (Soft, colorful background light) */}
              <div className="absolute top-1/4 left-6 w-72 h-72 bg-[#84CC16]/20 rounded-full blur-[100px] pointer-events-none" />
              <div className="absolute top-1/3 right-4 w-80 h-80 bg-[#009CD4]/25 rounded-full blur-[110px] pointer-events-none" />
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-96 h-40 bg-gradient-to-t from-[#8BD81B]/15 via-[#009CD4]/15 to-transparent rounded-full blur-[70px] pointer-events-none" />

              {/* Top Cards (Stacked cleanly above on mobile, floating at top corners on sm+) */}
              <div className="flex flex-wrap items-center justify-between gap-2 sm:contents">
                {/* Floating Card 2: Top-Left "AI Study Tutor" */}
                <div className="sm:absolute sm:top-2 sm:left-0 z-30 px-3 py-1.5 rounded-full bg-[#001F3F]/90 backdrop-blur-xl border border-[#8BD81B]/50 shadow-xl shadow-black/40 flex items-center gap-2 animate-in fade-in slide-in-from-left-4 duration-500 hover:scale-105 transition-transform">
                  <div className="w-5 h-5 rounded-full bg-[#84CC16]/20 flex items-center justify-center text-[#8BD81B]">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-black text-white">AI Study Tutor</span>
                  <span className="px-1.5 py-0.2 rounded text-[9px] font-extrabold uppercase bg-[#8BD81B]/30 text-[#8BD81B]">
                    24/7
                  </span>
                </div>

                {/* Floating Card 1: Top-Right "Study Smarter, Achieve Bigger!" */}
                <div className="sm:absolute sm:top-0 sm:right-0 z-30 p-2 sm:p-2.5 rounded-2xl bg-[#001F3F]/90 backdrop-blur-xl border border-[#009CD4]/40 shadow-2xl shadow-black/50 flex items-center gap-2.5 animate-in fade-in slide-in-from-top-4 duration-500 hover:scale-[1.02] transition-transform">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#009CD4] to-[#84CC16] p-0.5 shadow-md shrink-0 flex items-center justify-center text-white">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-black text-white leading-tight">
                      Study Smarter, Achieve Bigger!
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-bold text-[#8BD81B] flex items-center gap-1 mt-0.5">
                      <span>Join the Notoloop Community</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Transparent Vector Cutout of the Students (Full uncropped) */}
              <div className="relative z-20 flex justify-center items-center">
                <Image
                  src="/images/hero-students-vector.png"
                  alt="Notoloop Student Ambassadors - Study Smarter, Achieve Bigger! Join the Notoloop Community!"
                  width={772}
                  height={674}
                  priority
                  sizes="(max-width: 640px) 340px, (max-width: 1024px) 420px, 440px"
                  className="w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[440px] h-auto object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.65)] filter transition-transform duration-500 hover:scale-[1.01]"
                />
              </div>

              {/* Bottom Cards (2-col grid below on mobile, floating at bottom corners on sm+) */}
              <div className="grid grid-cols-1 xs:grid-cols-2 sm:contents gap-2">
                {/* Floating Card 3: Bottom-Left "Verified Notes" */}
                <div className="sm:absolute sm:bottom-0 sm:left-0 z-30 p-2.5 rounded-2xl bg-[#001F3F]/90 backdrop-blur-xl border border-white/15 shadow-xl shadow-black/40 flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-4 duration-700 hover:scale-[1.02] transition-transform">
                  <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-[#009CD4] flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-white leading-tight">
                      Verified Notes
                    </div>
                    <div className="text-[10px] text-slate-300 font-semibold">
                      100% Exam-Tested Solves
                    </div>
                  </div>
                </div>

                {/* Floating Card 4: Bottom-Right "Notoloop Ambassadors" */}
                <div className="sm:absolute sm:bottom-0 sm:right-0 z-30 px-3 py-2 rounded-2xl bg-[#001F3F]/95 backdrop-blur-xl border border-[#84CC16]/40 shadow-xl shadow-black/50 flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-4 duration-700 hover:scale-[1.02] transition-transform">
                  <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-[#84CC16] to-[#009CD4] p-0.5 flex items-center justify-center shrink-0">
                    <div className="w-full h-full bg-[#002244] rounded-[10px] flex items-center justify-center text-[#8BD81B] font-black text-xs">
                      ✓
                    </div>
                  </div>
                  <div className="text-left">
                    <span className="text-xs font-black text-white block leading-tight">
                      Notoloop Ambassadors
                    </span>
                    <span className="text-[10px] font-bold text-[#8BD81B]">
                      Top Achievers &amp; Dean&apos;s Listers
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Grounding Soft Radial Shadow / Pedestal */}
              <div className="hidden sm:block absolute bottom-10 left-1/2 -translate-x-1/2 w-4/5 h-8 bg-black/50 blur-xl rounded-full z-10 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
