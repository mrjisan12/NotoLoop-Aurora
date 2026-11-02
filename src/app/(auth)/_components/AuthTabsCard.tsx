'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { BookOpen, Eye, EyeOff, CheckCircle2, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { UNIVERSITIES } from '@/constants/mockData';

interface AuthTabsCardProps {
  initialTab?: 'signin' | 'signup';
}

export const AuthTabsCard: React.FC<AuthTabsCardProps> = ({
  initialTab = 'signin',
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const { login } = useAuth();

  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>(
    initialTab || (pathname === '/signup' ? 'signup' : 'signin')
  );

  // Sync tab if URL changes
  useEffect(() => {
    if (pathname === '/signup') {
      setActiveTab('signup');
    } else if (pathname === '/login') {
      setActiveTab('signin');
    }
  }, [pathname]);

  // Handle switching tabs
  const handleTabChange = (tab: 'signin' | 'signup') => {
    setActiveTab(tab);
    // Smoothly update URL without hard page reload
    if (typeof window !== 'undefined') {
      const targetUrl = tab === 'signin' ? '/login' : '/signup';
      window.history.replaceState(null, '', targetUrl);
    }
  };

  // Sign In Form States
  const [signInEmail, setSignInEmail] = useState('sarah.tasnim@northsouth.edu');
  const [signInPassword, setSignInPassword] = useState('password123');
  const [showSignInPassword, setShowSignInPassword] = useState(false);

  // Sign Up Form States
  const [signUpName, setSignUpName] = useState('Sarah Tasnim');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpUniversity, setSignUpUniversity] = useState('NSU');
  const [signUpDepartment, setSignUpDepartment] = useState('Computer Science');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);

  // Handle Sign In Submit
  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      login(signInEmail);
      setIsLoading(false);
      router.push('/account/dashboard');
    }, 700);
  };

  // Handle Sign Up Submit
  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      login(signUpEmail || 'sarah.tasnim@northsouth.edu');
      setIsLoading(false);
      router.push('/account/dashboard');
    }, 800);
  };

  return (
    <div className="w-full max-w-[420px] bg-white border border-slate-200/90 rounded-3xl p-7 sm:p-9 shadow-xl shadow-slate-200/50 transition-all duration-300">
      {/* Brand Logo Header (matching reference image) */}
      <div className="flex items-center justify-center gap-3 mb-7">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-500/25">
          <BookOpen className="w-6 h-6 text-white stroke-[2.2]" />
        </div>
        <span className="text-2xl font-black tracking-tight text-slate-900">
          Note<span className="text-indigo-600">Loop</span>
        </span>
      </div>

      {/* Segmented Switcher Buttons: Sign In / Sign Up */}
      <div className="w-full bg-[#F1F3F7] p-1 rounded-2xl flex items-center mb-6">
        <button
          type="button"
          onClick={() => handleTabChange('signin')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer text-center ${
            activeTab === 'signin'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Sign In
        </button>

        <button
          type="button"
          onClick={() => handleTabChange('signup')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer text-center ${
            activeTab === 'signup'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Sign Up
        </button>
      </div>

      {/* SIGN IN FORM */}
      {activeTab === 'signin' && (
        <form onSubmit={handleSignInSubmit} className="space-y-4 animate-in fade-in duration-200">
          {/* Email Field */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-800">
              Email
            </label>
            <input
              type="email"
              required
              value={signInEmail}
              onChange={(e) => setSignInEmail(e.target.value)}
              placeholder="your.email@example.com"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-800">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                Forgot?
              </Link>
            </div>
            <div className="relative flex items-center">
              <input
                type={showSignInPassword ? 'text' : 'password'}
                required
                value={signInPassword}
                onChange={(e) => setSignInPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowSignInPassword(!showSignInPassword)}
                className="absolute right-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label="Toggle password visibility"
              >
                {showSignInPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Sign In CTA Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold text-sm shadow-md shadow-indigo-500/25 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </div>

          {/* Demo account note */}
          <div className="pt-2 text-center">
            <span className="text-[11px] text-slate-400">
              Demo mode: Pre-filled with verified NSU student account
            </span>
          </div>
        </form>
      )}

      {/* SIGN UP FORM */}
      {activeTab === 'signup' && (
        <form onSubmit={handleSignUpSubmit} className="space-y-3.5 animate-in fade-in duration-200">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-800">
              Full Name
            </label>
            <input
              type="text"
              required
              value={signUpName}
              onChange={(e) => setSignUpName(e.target.value)}
              placeholder="e.g. Sarah Tasnim"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>

          {/* University / Campus */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-800">
              University / Campus
            </label>
            <select
              value={signUpUniversity}
              onChange={(e) => setSignUpUniversity(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all cursor-pointer"
            >
              {UNIVERSITIES.map((u) => (
                <option key={u.code} value={u.code}>
                  {u.code} - {u.fullName}
                </option>
              ))}
              <option value="A-Level">A-Level (CAIE / Edexcel)</option>
              <option value="O-Level">O-Level (CAIE / Edexcel)</option>
            </select>
          </div>

          {/* Email Field */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-800">
              Email
            </label>
            <input
              type="email"
              required
              value={signUpEmail}
              onChange={(e) => setSignUpEmail(e.target.value)}
              placeholder="your.email@example.com"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-800">
              Password
            </label>
            <div className="relative flex items-center">
              <input
                type={showSignUpPassword ? 'text' : 'password'}
                required
                value={signUpPassword}
                onChange={(e) => setSignUpPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowSignUpPassword(!showSignUpPassword)}
                className="absolute right-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label="Toggle password visibility"
              >
                {showSignUpPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Sign Up CTA Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold text-sm shadow-md shadow-indigo-500/25 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <span>Sign Up</span>
              )}
            </button>
          </div>

          {/* Terms notice */}
          <p className="text-[11px] text-slate-400 text-center pt-1">
            By signing up, you agree to NoteLoop&apos;s Terms &amp; Student Honor Code.
          </p>
        </form>
      )}
    </div>
  );
};

