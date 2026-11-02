import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Logo } from '@/components/shared/Logo';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between text-slate-900 relative overflow-hidden">
      {/* Background ambient gentle glows */}
      <div className="absolute top-0 right-1/4 -translate-y-12 w-96 h-96 bg-[#84CC16]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-[#009CD4]/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <header className="max-w-7xl w-full mx-auto p-4 sm:p-6 flex items-center justify-between z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#003366] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Notoloop</span>
        </Link>

        <Logo variant="light" size="sm" showTagline={false} />
      </header>

      {/* Main Form Center Box */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 z-10 my-2 sm:my-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="p-4 sm:p-6 text-center text-xs text-slate-500 z-10 border-t border-slate-200/80">
        <p>© 2026 Notoloop. Bangladesh&apos;s Premier Student Knowledge Marketplace.</p>
      </footer>
    </div>
  );
}
