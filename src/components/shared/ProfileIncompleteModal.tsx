'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldAlert, ArrowRight, X, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getProfileCompletion } from '@/lib/profileCompletion';

interface ProfileIncompleteModalProps {
  open: boolean;
  onClose: () => void;
  actionLabel?: string;
}

export const ProfileIncompleteModal: React.FC<ProfileIncompleteModalProps> = ({
  open,
  onClose,
  actionLabel = 'use this feature',
}) => {
  const { user } = useAuth();
  if (!open) return null;

  const completion = getProfileCompletion(user);
  const pct = completion.percentage;
  const pendingItems = completion.items.filter((item) => !item.completed);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-incomplete-title"
    >
      <div className="w-full max-w-md rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="px-6 pt-6 pb-4 flex items-start justify-between gap-3 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3
                id="profile-incomplete-title"
                className="text-base font-black text-[#003366]"
              >
                Complete Your Profile First (100%)
              </h3>
              <p className="text-xs font-semibold text-amber-700 mt-0.5">
                Current progress: {pct}% complete
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close popup"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            To keep NotoLoop safe, verified, and trustworthy for every student,
            you need a <strong className="text-[#003366]">100% complete profile</strong>{' '}
            before you can <strong className="text-[#003366]">{actionLabel}</strong>.
            Once your profile is complete, all marketplace features will unlock
            automatically.
          </p>

          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
              <span>Profile Completion</span>
              <span className="text-[#003366]">{pct}% / 100%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#009CD4] to-[#84CC16] transition-all"
                style={{ width: `${Math.max(pct, 6)}%` }}
              />
            </div>
          </div>

          {pendingItems.length > 0 && (
            <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Remaining steps ({pendingItems.length})
              </p>
              <ul className="space-y-1.5">
                {pendingItems.slice(0, 3).map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between text-xs text-slate-700"
                  >
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                      {item.title}
                    </span>
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded-full border border-amber-200">
                      {item.badgeText}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-1 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Maybe Later
            </button>
            <Link
              href="/account/profile"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#003366] hover:bg-[#0B1B3D] text-white text-xs font-bold shadow-xs transition-colors"
            >
              <span>Complete Profile Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
