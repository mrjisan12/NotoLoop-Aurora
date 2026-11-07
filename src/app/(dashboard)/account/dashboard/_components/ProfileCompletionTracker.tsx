'use client';

import React from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  CircleDashed,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  Edit,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getProfileCompletion } from '@/lib/profileCompletion';
import { CURRENT_USER } from '@/constants/mockData';

export const ProfileCompletionTracker: React.FC = () => {
  const { user } = useAuth();
  const currentUser = user || CURRENT_USER;
  const completion = getProfileCompletion(currentUser);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
      {/* Top Header */}
      <div className="p-4 sm:p-5 border-b border-slate-100 bg-gradient-to-r from-slate-50/80 to-white">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-lime-100 text-[#003366] flex items-center justify-center shrink-0 shadow-2xs">
              <Sparkles className="w-4 h-4 text-[#84CC16]" />
            </div>
            <div>
              <h3 className="text-sm font-black text-[#0B1B3D] tracking-tight">
                Profile Completion Tracker
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">
                {completion.isComplete
                  ? 'Account Active & 100% Approved'
                  : 'Action required to activate account'}
              </p>
            </div>
          </div>

          {/* Status Pill */}
          {completion.isComplete ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200 shadow-2xs shrink-0">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Active</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-amber-50 text-amber-800 border border-amber-200 shadow-2xs shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              <span>Pending</span>
            </span>
          )}
        </div>

        {/* Progress Bar & Percentage */}
        <div className="mt-3.5 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700">
              Profile Strength
            </span>
            <span className="font-black font-mono text-[#003366] text-sm">
              {completion.percentage}%
            </span>
          </div>

          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/80">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${
                completion.isComplete
                  ? 'bg-gradient-to-r from-[#84CC16] to-[#10B981]'
                  : 'bg-gradient-to-r from-amber-400 to-[#84CC16]'
              }`}
              style={{ width: `${completion.percentage}%` }}
            />
          </div>

          <p className="text-[11px] text-slate-500 pt-0.5 leading-relaxed">
            {completion.isComplete ? (
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 inline shrink-0" />
                All requirements completed! Your store is live to peers.
              </span>
            ) : (
              <span>
                Complete remaining{' '}
                <strong className="text-slate-800 font-bold">
                  {completion.totalCount - completion.completedCount} steps
                </strong>{' '}
                to get verified and approve your store.
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Checklist Items */}
      <div className="p-3.5 sm:p-5 space-y-2.5 divide-y divide-slate-100">
        {completion.items.map((item) => (
          <div
            key={item.id}
            className={`pt-2.5 first:pt-0 flex items-start justify-between gap-3 transition-colors ${
              item.completed ? 'opacity-90' : 'opacity-100'
            }`}
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <div className="shrink-0 mt-0.5">
                {item.completed ? (
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                ) : (
                  <div className="w-5 h-5 rounded-full bg-amber-50 border border-amber-300 text-amber-600 flex items-center justify-center">
                    <CircleDashed className="w-3.5 h-3.5 animate-spin" />
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h4
                    className={`text-xs font-bold leading-tight ${
                      item.completed ? 'text-slate-800' : 'text-[#0B1B3D]'
                    }`}
                  >
                    {item.title}
                  </h4>
                </div>
                <p className="text-[11px] text-slate-500 truncate max-w-[220px] sm:max-w-xs mt-0.5">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              {item.completed ? (
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                  Done
                </span>
              ) : (
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-200">
                  {item.badgeText}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* CTA Button Footer */}
      <div className="p-3.5 sm:p-5 bg-slate-50/70 border-t border-slate-100">
        {!completion.isComplete ? (
          <Link
            href="/account/profile"
            className="w-full py-2.5 px-4 rounded-xl bg-[#003366] hover:bg-[#002244] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all active:scale-[0.99] group cursor-pointer"
          >
            <span>Complete Profile &amp; Activate</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#84CC16] group-hover:translate-x-0.5 transition-transform" />
          </Link>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              href="/account/profile"
              className="flex-1 py-2 px-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-2xs"
            >
              <Edit className="w-3.5 h-3.5 text-slate-500" />
              <span>Edit Profile</span>
            </Link>
            <Link
              href={`/stores/${currentUser.username || 'store'}`}
              className="py-2 px-3 rounded-xl bg-[#003366] hover:bg-[#002244] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs"
            >
              <span>View Store</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#84CC16]" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

