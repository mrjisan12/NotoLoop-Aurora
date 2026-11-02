import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function AiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen w-screen overflow-hidden bg-[#0B091B] text-slate-100 flex flex-col">
      {/* Top micro navbar for AI environment */}
      <header className="h-12 border-b border-purple-900/40 bg-[#0D0B21] px-4 flex items-center justify-between shrink-0">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to NotoLoop Marketplace</span>
        </Link>
        <div className="flex items-center gap-2 text-xs text-purple-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>LoopAI 2.0 Active</span>
        </div>
      </header>

      {/* Full height workspace */}
      <div className="flex-1 overflow-hidden flex">{children}</div>
    </div>
  );
}

