import React from 'react';
import Link from 'next/link';
import { Heart, Sparkles, ShieldCheck, Mail, ArrowUpRight } from 'lucide-react';
import { UNIVERSITIES } from '@/constants/mockData';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#0D0B21] border-t border-purple-900/30 text-slate-300 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-purple-900/20">
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-violet-400 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-[#0D0B21] rounded-[10px] flex items-center justify-center">
                  <span className="font-extrabold text-lg text-purple-400">∞</span>
                </div>
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Noto<span className="text-purple-400">Loop</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Bangladesh&apos;s premier student-to-student resource marketplace. Exchange lecture notes, past exam solutions, formula cheat sheets, and study smarter together.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-purple-300">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/20">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Verified Student Creators
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/20">
                <Sparkles className="w-4 h-4 text-purple-400" />
                LoopAI Study Companion
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">
              Marketplace
            </h5>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/resources" className="hover:text-purple-400 transition-colors">
                  All Resources
                </Link>
              </li>
              <li>
                <Link href="/resources?level=University" className="hover:text-purple-400 transition-colors">
                  University Notes
                </Link>
              </li>
              <li>
                <Link href="/resources?level=A-Level" className="hover:text-purple-400 transition-colors">
                  A-Level Materials
                </Link>
              </li>
              <li>
                <Link href="/resources?level=O-Level" className="hover:text-purple-400 transition-colors">
                  O-Level Past Papers
                </Link>
              </li>
              <li>
                <Link href="/ai-chat" className="text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1">
                  Ask LoopAI <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* University Hubs */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">
              University Hubs
            </h5>
            <ul className="space-y-2 text-sm text-slate-400">
              {UNIVERSITIES.slice(0, 5).map((u) => (
                <li key={u.code}>
                  <Link
                    href={`/resources?university=${u.code}`}
                    className="hover:text-purple-400 transition-colors"
                  >
                    {u.fullName} ({u.code})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Creator & Earnings */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">
              Student Sellers
            </h5>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/stores/create" className="hover:text-purple-400 transition-colors">
                  Open a Student Store
                </Link>
              </li>
              <li>
                <Link href="/account/dashboard" className="hover:text-purple-400 transition-colors">
                  Seller Dashboard
                </Link>
              </li>
              <li>
                <Link href="/account/transactions" className="hover:text-purple-400 transition-colors">
                  Payouts & Earnings
                </Link>
              </li>
              <li>
                <span className="text-xs text-slate-500 block pt-1">
                  Instant payouts via bKash, Nagad & Rocket ৳
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 NotoLoop Bangladesh. Made with pride for students by students.</p>
          <div className="flex items-center gap-6">
            {/* <span className="flex items-center gap-1">
                Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" /> in Dhaka
              </span> */}
            <span>Terms of Service</span>
            <span>Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

