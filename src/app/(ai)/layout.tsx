import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Sparkles, ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/shared/Logo';

export default function AiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-[100dvh] w-full overflow-hidden bg-[#00172E] text-slate-100 flex flex-col font-sans">
      {/* Top micro navbar for NotoAITutor environment */}
      <header className="h-14 border-b border-[#003366] bg-[#002244]/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#8BD81B]" />
            <span className="hidden sm:inline">Back to Notoloop</span>
          </Link>

          <div className="h-4 w-px bg-slate-700/80 hidden sm:block" />

          {/* Mini Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/notoloop-icon.png"
              alt="Notoloop"
              width={26}
              height={26}
              className="object-contain"
            />
            <span className="text-sm font-bold tracking-tight text-white hidden md:inline">
              noto<span className="text-[#8BD81B]">loop</span>{' '}
              <span className="text-[#009CD4] text-xs font-mono font-semibold">
                AITutor
              </span>
            </span>
          </Link>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium text-slate-300 bg-[#001F3F] px-2.5 py-1 rounded-full border border-[#003366]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#84CC16]" />
            Peer-Verified Model
          </span>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#001F3F] border border-[#003366] text-xs text-slate-200">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8BD81B] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#84CC16]" />
            </span>
            <span className="text-xs font-bold text-slate-200">
              NotoAI <span className="text-[#8BD81B]">2.0 Active</span>
            </span>
          </div>
        </div>
      </header>

      {/* Full height workspace */}
      <div className="flex-1 overflow-hidden flex relative">
        {/* Subtle ambient brand glow in background */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#009CD4]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#84CC16]/10 rounded-full blur-[140px] pointer-events-none" />
        {children}
      </div>
    </div>
  );
}
