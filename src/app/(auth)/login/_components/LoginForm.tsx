'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';

export const LoginForm: React.FC = () => {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState('sarah.tasnim@northsouth.edu');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      login(email);
      setIsLoading(false);
      router.push('/account/dashboard');
    }, 800);
  };

  return (
    <div className="w-full max-w-md bg-[#13112c] border border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-950/60 text-white">
      {/* Title */}
      <div className="text-center space-y-2 mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          Welcome back
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Sign in to access your notes, student store, and study materials
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email / Student ID */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-purple-200">
            University Email or Username
          </label>
          <div className="relative flex items-center">
            <Mail className="w-4 h-4 text-purple-400 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. sarah.tasnim@northsouth.edu"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#181538] border border-purple-500/30 text-white text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-purple-200">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative flex items-center">
            <Lock className="w-4 h-4 text-purple-400 absolute left-3.5 pointer-events-none" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-10 py-3 rounded-xl bg-[#181538] border border-purple-500/30 text-white text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 text-slate-400 hover:text-white"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Remember me */}
        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 rounded accent-purple-600 bg-[#181538] border-purple-500/40"
            />
            <span>Remember me on this browser</span>
          </label>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            fullWidth
            size="lg"
            isLoading={isLoading}
            className="shadow-lg shadow-purple-600/30"
          >
            <span>Sign In to Account</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </form>

      {/* Demo helper */}
      <div className="mt-5 p-3 rounded-xl bg-purple-950/40 border border-purple-500/20 text-xs text-purple-300 flex items-center justify-between">
        <span>Demo: pre-filled with student account</span>
        <span className="font-mono text-[10px] bg-purple-900/60 px-1.5 py-0.5 rounded">
          NSU · Sarah
        </span>
      </div>

      {/* Sign up link */}
      <div className="mt-6 pt-5 border-t border-slate-800 text-center text-xs text-slate-400">
        Don&apos;t have a NoteLoop account yet?{' '}
        <Link
          href="/signup"
          className="font-bold text-purple-400 hover:text-purple-300 transition-colors ml-1"
        >
          Sign up free
        </Link>
      </div>
    </div>
  );
};

