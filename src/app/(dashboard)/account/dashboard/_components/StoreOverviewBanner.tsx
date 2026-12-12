'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Edit, CheckCircle2, ExternalLink, Star, ShieldCheck, AlertCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { DEFAULT_AVATAR_URL } from '@/lib/defaultAvatar';
import { getProfileCompletion } from '@/lib/profileCompletion';
import { useGetDashboardOverviewQuery } from '@/store/api/endpoints';

export const StoreOverviewBanner: React.FC = () => {
  const { user, isLoggedIn } = useAuth();
  const { data: overview } = useGetDashboardOverviewQuery(undefined, {
    skip: !isLoggedIn,
  });
  const currentUser = user;
  const completion = getProfileCompletion(currentUser);
  const completionPct =
    overview?.profile_completion_percentage ?? completion.percentage;
  const isComplete = completionPct === 100;

  const storeName =
    currentUser?.store_info?.name ||
    currentUser?.storeName ||
    `${currentUser?.name || 'Student'}'s Study Hub`;
  const rating = overview?.average_rating ?? 0;
  const conversionRate =
    currentUser?.store_info?.conversion_rate || '0.0%';
  const username = currentUser?.username || '';
  const avatar =
    currentUser?.avatarUrl ||
    currentUser?.avatar ||
    DEFAULT_AVATAR_URL;
  const university = currentUser?.university || 'NotoLoop';
  const department = currentUser?.department || '';
  const yearLevel = currentUser?.year || '';

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-5 shadow-xs">
      <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
        <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border-2 border-slate-200 shrink-0 shadow-xs">
          <Image
            src={avatar}
            alt={currentUser?.name || 'Student'}
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <h1 className="text-lg sm:text-2xl font-black text-[#0B1B3D] tracking-tight truncate">
              {storeName}
            </h1>
            <span title="Verified Notoloop Creator" className="inline-flex shrink-0">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#84CC16]" />
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5 truncate">
            {[university, department, yearLevel].filter(Boolean).join(' • ')}
          </p>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-2 text-xs">
            {isComplete ? (
              <span className="inline-flex items-center gap-1 font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Active &amp; Approved</span>
              </span>
            ) : (
              <Link
                href="/account/profile"
                className="inline-flex items-center gap-1 font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 hover:bg-amber-100 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                <span>Profile {completionPct}% Complete (Action Required)</span>
              </Link>
            )}
            <span className="text-slate-300 hidden xs:inline">•</span>
            <span className="flex items-center gap-1 font-bold text-amber-500">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{rating} Seller Rating</span>
            </span>
            <span className="text-slate-300 hidden xs:inline">•</span>
            <span className="text-[#003366] font-bold">
              Conversion Rate: <span className="text-[#003366] font-black">{conversionRate}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5 sm:gap-3 w-full md:w-auto pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
        <Link
          href={`/stores/${username}`}
          className="px-3.5 sm:px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center justify-center gap-1.5 sm:gap-2 transition-all cursor-pointer shadow-2xs"
        >
          <span>View Store</span>
          <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
        </Link>
        <Link
          href="/account/profile"
          className="px-3.5 sm:px-4 py-2.5 rounded-xl bg-[#0B1B3D] hover:bg-[#142d5f] text-white text-xs font-bold flex items-center justify-center gap-1.5 sm:gap-2 shadow-xs transition-all cursor-pointer"
        >
          <Edit className="w-3.5 h-3.5 text-[#84CC16]" />
          <span>Edit Profile</span>
        </Link>
      </div>
    </div>
  );
};
