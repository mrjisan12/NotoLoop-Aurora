'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, CheckCircle2, ArrowLeft, Send } from 'lucide-react';
import { Logo } from '@/components/shared/Logo';

export const ForgotPasswordForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 700);
  };

  return (
    <div className="w-full max-w-[440px] bg-white border border-slate-200/90 rounded-3xl p-7 sm:p-9 shadow-xl shadow-slate-200/60 transition-all duration-300">
      {/* Brand Logo Header */}
      <div className="flex justify-center mb-6">
        <Logo variant="light" size="md" showTagline={true} />
      </div>

      {isSubmitted ? (
        <div className="text-center space-y-4 py-2 animate-in fade-in">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#84CC16] border border-emerald-200 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <h2 className="text-xl font-bold tracking-tight text-[#003366]">
            Check your inbox
          </h2>

          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
            We sent a secure password reset link to{' '}
            <span className="font-semibold text-[#003366] font-mono">
              {email}
            </span>
            . Please check your inbox or spam folder.
          </p>

          <div className="pt-3">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold border-2 border-[#8BD81B] transition-all shadow-md active:scale-95"
            >
              <ArrowLeft className="w-4 h-4 text-[#8BD81B]" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="text-center space-y-1 mb-6">
            <h1 className="text-xl font-bold tracking-tight text-[#003366]">
              Reset Your Password
            </h1>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Enter your student email address and we&apos;ll send you a recovery link.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-800">
                University Email Address
              </label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. sarah.tasnim@northsouth.edu"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16] transition-all"
                />
              </div>
            </div>

            <div className="pt-1">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-[#003366] hover:bg-[#002244] text-white font-bold text-sm border-2 border-[#8BD81B] shadow-md hover:shadow-emerald-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Send Reset Link</span>
                    <Send className="w-4 h-4 text-[#8BD81B]" />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-100 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#003366] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </>
      )}
    </div>
  );
};
