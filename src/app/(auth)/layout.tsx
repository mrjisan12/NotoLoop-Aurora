import React from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen } from 'lucide-react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F6F8FC] flex flex-col justify-between text-slate-900 relative overflow-hidden">
      {/* Background ambient gentle glow */}
      <div className="absolute top-0 right-1/4 -translate-y-12 w-96 h-96 bg-purple-200/40 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-indigo-200/30 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <header className="max-w-7xl w-full mx-auto p-4 sm:p-6 flex items-center justify-between z-10">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to NoteLoop</span>
        </Link>

        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white text-sm font-bold shadow-md shadow-indigo-600/25">
            <BookOpen className="w-4 h-4 text-white" />
          </div>
          <span className="font-extrabold text-base tracking-tight text-slate-900">
            Note<span className="text-indigo-600">Loop</span>
          </span>
        </Link>
      </header>

      {/* Main Form Center Box */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 z-10 my-4 sm:my-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="p-4 sm:p-6 text-center text-xs text-slate-400 z-10 border-t border-slate-200/60">
        <p>© 2026 NoteLoop. Bangladesh&apos;s Premier Student Knowledge Marketplace.</p>
      </footer>
    </div>
  );
}
