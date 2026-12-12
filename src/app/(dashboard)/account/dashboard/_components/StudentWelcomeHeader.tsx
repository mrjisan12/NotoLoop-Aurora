'use client';

import React from 'react';
import Image from 'next/image';
import { Sparkles, GraduationCap } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { DEFAULT_AVATAR_URL } from '@/lib/defaultAvatar';

export const StudentWelcomeHeader: React.FC = () => {
  const { user } = useAuth();

  const name = user?.name || 'Tanvir Hasan';
  const university = user?.university || 'BRAC University';
  const department = user?.department || 'Computer Science & Engineering';
  const year = user?.year || '2nd Year';
  const avatar =
    user?.avatarUrl ||
    user?.avatar ||
    DEFAULT_AVATAR_URL;

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-slate-200 shadow-2xs shrink-0">
          <Image
            src={avatar}
            alt={name}
            fill
            sizes="56px"
            className="object-cover"
          />
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#84CC16] border-2 border-white rounded-full shadow-2xs" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-[#0B1B3D] tracking-tight">
              Welcome back, {name} 👋
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            {university} • {department} • {year}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 self-start sm:self-auto">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-sky-50 text-sky-800 border border-sky-200">
          <GraduationCap className="w-3.5 h-3.5 text-[#0284C7]" />
          <span>Spring 2026 Learner</span>
        </span>
      </div>
    </div>
  );
};

