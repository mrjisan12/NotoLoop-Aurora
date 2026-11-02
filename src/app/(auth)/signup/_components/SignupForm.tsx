'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Mail, Lock, School, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { UNIVERSITIES } from '@/constants/mockData';

export const SignupForm: React.FC = () => {
  const router = useRouter();
  const { login } = useAuth();

  const [name, setName] = useState('Sarah Tasnim');
  const [email, setEmail] = useState('sarah.tasnim@northsouth.edu');
  const [university, setUniversity] = useState('NSU');
  const [department, setDepartment] = useState('Computer Science');
  const [password, setPassword] = useState('password123');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      login(email);
      setIsLoading(false);
      router.push('/account/dashboard');
    }, 900);
  };

  return (
    <div className="w-full max-w-lg bg-[#13112c] border border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-950/60 text-white">
      {/* Title */}
      <div className="text-center space-y-2 mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          Create student account
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Join thousands of university peers sharing notes and studying smarter
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-purple-200">
            Full Name
          </label>
          <div className="relative flex items-center">
            <User className="w-4 h-4 text-purple-400 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Sarah Tasnim"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#181538] border border-purple-500/30 text-white text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
            />
          </div>
        </div>

        {/* University & Department */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-purple-200">
              Campus / Board
            </label>
            <div className="relative flex items-center">
              <School className="w-4 h-4 text-purple-400 absolute left-3.5 pointer-events-none" />
              <select
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#181538] border border-purple-500/30 text-white text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-purple-400 cursor-pointer"
              >
                {UNIVERSITIES.map((u) => (
                  <option key={u.code} value={u.code} className="bg-[#13112c]">
                    {u.code} ({u.fullName})
                  </option>
                ))}
                <option value="A-Level" className="bg-[#13112c]">
                  A-Level (CAIE/Edexcel)
                </option>
                <option value="O-Level" className="bg-[#13112c]">
                  O-Level (CAIE/Edexcel)
                </option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-purple-200">
              Department
            </label>
            <input
              type="text"
              required
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              placeholder="Computer Science"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#181538] border border-purple-500/30 text-white text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
            />
          </div>
        </div>

        {/* University Email */}
        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-purple-200">
            University / Student Email
          </label>
          <div className="relative flex items-center">
            <Mail className="w-4 h-4 text-purple-400 absolute left-3.5 pointer-events-none" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="sarah.tasnim@northsouth.edu"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#181538] border border-purple-500/30 text-white text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-purple-200">
            Create Password
          </label>
          <div className="relative flex items-center">
            <Lock className="w-4 h-4 text-purple-400 absolute left-3.5 pointer-events-none" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#181538] border border-purple-500/30 text-white text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            fullWidth
            size="lg"
            isLoading={isLoading}
            className="shadow-lg shadow-purple-600/30"
          >
            <span>Create Student Account</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </form>

      {/* Login link */}
      <div className="mt-6 pt-5 border-t border-slate-800 text-center text-xs text-slate-400">
        Already have a NoteLoop account?{' '}
        <Link
          href="/login"
          className="font-bold text-purple-400 hover:text-purple-300 transition-colors ml-1"
        >
          Sign in
        </Link>
      </div>
    </div>
  );
};

