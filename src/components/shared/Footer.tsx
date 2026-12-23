'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  Mail,
  ArrowUpRight,
  Bot,
} from 'lucide-react';
import { Logo } from '@/components/shared/Logo';
import { UNIVERSITIES } from '@/constants/mockData';
import { useAuth } from '@/context/AuthContext';

export const Footer: React.FC = () => {
  const router = useRouter();
  const { user, isLoggedIn } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleOpenStore = (e: React.MouseEvent) => {
    e.preventDefault();
    if (mounted && isLoggedIn && user) {
      router.push('/account/profile');
    } else {
      router.push('/login?redirect=' + encodeURIComponent('/account/profile'));
    }
  };
  const handleFooterNavClick = (e: React.MouseEvent<HTMLElement>) => {
    const anchor = (e.target as HTMLElement | null)?.closest('a');
    const href = anchor?.getAttribute('href');
    if (href && href.startsWith('/') && !href.includes('#')) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  };

  return (
    <footer
      onClickCapture={handleFooterNavClick}
      className="w-full bg-[#003366] text-slate-300 border-t border-[#002244] pt-16 pb-12 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-700/60">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="dark" size="md" showTagline={true} />

            <p className="text-sm text-slate-300 max-w-sm leading-relaxed pt-1">
              Bangladesh&apos;s premier student-to-student resource marketplace.
              Exchange lecture notes, past exam solutions, formula cheat sheets,
              and study smarter with NotoAITutor.
            </p>

            {/* Micro value badges */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5 text-xs text-slate-300">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 text-[#8BD81B] border border-emerald-500/30">
                <ShieldCheck className="w-3.5 h-3.5 text-[#84CC16]" />
                Verified Student Creators
              </span>
              {/* <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-950/60 text-[#009CD4] border border-sky-500/30">
                <Bot className="w-3.5 h-3.5" />
                NotoAITutor 24/7
              </span> */}
            </div>

            {/* Social Links with crisp SVGs */}
            <div className="pt-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Connect with the Community
              </p>
              <div className="flex items-center gap-3">
                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-[#84CC16] hover:text-[#003366] flex items-center justify-center text-slate-300 transition-all"
                  aria-label="Facebook"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                {/* Twitter / X */}
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-[#009CD4] hover:text-white flex items-center justify-center text-slate-300 transition-all"
                  aria-label="Twitter / X"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-[#009CD4] hover:text-white flex items-center justify-center text-slate-300 transition-all"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-[#8BD81B] hover:text-[#003366] flex items-center justify-center text-slate-300 transition-all"
                  aria-label="GitHub"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links / Platform */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">
              Platform
            </h5>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/resources"
                  className="hover:text-[#8BD81B] transition-colors flex items-center justify-between group"
                >
                  <span>Explore Notes</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <span
                  aria-disabled="true"
                  title="NotoAITutor is coming soon"
                  className="text-slate-400 font-semibold flex items-center gap-2 cursor-not-allowed select-none"
                >
                  <Bot className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>NotoAITutor</span>
                  <span className="px-1.5 py-0.5 rounded-full text-[9px] font-extrabold tracking-wide bg-amber-500/20 text-amber-300 border border-amber-400/30">
                    Coming soon
                  </span>
                </span>
              </li>
              <li>
                <Link
                  href="/community"
                  className="hover:text-[#8BD81B] transition-colors"
                >
                  Community &amp; Q&amp;A
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-[#8BD81B] transition-colors"
                >
                  Academic Blog
                </Link>
              </li>
              <li>
                <Link
                  href={mounted && isLoggedIn && user ? '/account/profile' : '/login?redirect=%2Faccount%2Fprofile'}
                  onClick={handleOpenStore}
                  className="hover:text-[#8BD81B] transition-colors"
                >
                  Open a Student Store
                </Link>
              </li>
            </ul>
          </div>

          {/* University Hubs */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">
              University Hubs
            </h5>
            <ul className="space-y-2 text-sm text-slate-300">
              {UNIVERSITIES.slice(0, 5).map((u) => (
                <li key={u.code}>
                  <Link
                    href={`/resources?university=${u.code}`}
                    className="hover:text-[#009CD4] transition-colors flex items-center justify-between"
                  >
                    <span>{u.name} Notes</span>
                    {/* <span className="text-[10px] text-slate-400 font-mono">
                      {u.code}
                    </span> */}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/resources?level=A-Level"
                  className="hover:text-[#009CD4] transition-colors"
                >
                  CAIE / Edexcel A-Levels
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Legal */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">
              Support &amp; Legal
            </h5>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/community"
                  className="hover:text-white transition-colors"
                >
                  FAQ &amp; Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>Contact Us</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/community"
                  className="hover:text-white transition-colors"
                >
                  Honor Code &amp; Integrity
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>


        {/* Copyright Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Notoloop. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/resources" className="hover:text-white transition-colors">
              Explore
            </Link>
            <Link href="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <Link href="/community" className="hover:text-white transition-colors">
              Community
            </Link>
            <Link href="/login" className="hover:text-white transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
