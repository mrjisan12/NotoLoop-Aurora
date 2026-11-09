import React from 'react';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import { HeroSearchInput } from './HeroSearchInput';
import { HeroBannerActionButtons } from './HeroBannerActionButtons';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#002244] via-[#001D38] to-[#00172E] text-white pt-8 pb-16 lg:pt-14 lg:pb-20 transition-colors">
      {/* Background ambient lighting glows extracted from logo */}
      <div className="absolute top-0 right-1/4 -translate-y-12 w-96 h-96 bg-[#84CC16]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-[#009CD4]/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-10 right-10 w-96 h-96 bg-[#8BD81B]/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Subtle modern geometric background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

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

            {/* Action Buttons: Upload Notes & Create Notes */}
            <HeroBannerActionButtons />

            {/* Search Input Bar with Quick Tags */}
            <div className="pt-1">
              <HeroSearchInput />
            </div>
          </div>

          {/* Right Column: Hero Ambassadors Community Graphic */}
          <div className="lg:col-span-6 flex justify-center items-center relative py-4 lg:py-0">
            <div className="relative w-full max-w-[580px]">
              {/* Vibrant Ambient Lemon & Cyan Glow Auras */}
              <div className="absolute -top-6 -left-6 w-72 h-72 bg-[#84CC16]/25 rounded-full blur-[90px] pointer-events-none animate-pulse" />
              <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-[#009CD4]/30 rounded-full blur-[100px] pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#8BD81B]/15 rounded-full blur-[110px] pointer-events-none" />

              {/* Floating Decorative Glass Badge: Campus Community */}
              <div className="absolute -top-3.5 -right-2 sm:-right-3 z-30 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#002244]/95 backdrop-blur-md border border-[#8BD81B]/60 shadow-xl shadow-black/40">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8BD81B] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#84CC16]" />
                </span>
                <span className="text-xs font-black text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#8BD81B]" />
                  <span>Campus Community</span>
                </span>
              </div>

              {/* Outer Frosted Glass Container with Glowing Gradient Rim */}
              <div className="relative z-20 p-2 sm:p-2.5 rounded-[28px] sm:rounded-[32px] bg-gradient-to-br from-[#8BD81B]/40 via-white/20 to-[#009CD4]/40 backdrop-blur-2xl shadow-2xl shadow-black/40 border border-white/20 group hover:shadow-[#84CC16]/20 transition-all duration-300">
                {/* Image Canvas with Clean Rounded Edges */}
                <div className="relative rounded-[22px] sm:rounded-[26px] overflow-hidden bg-white shadow-inner">
                  <Image
                    src="/images/hero-ambassadors.jpg"
                    alt="Notoloop Student Ambassadors - Study Smarter, Achieve Bigger! Join the Notoloop Community!"
                    width={1024}
                    height={682}
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 580px"
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
