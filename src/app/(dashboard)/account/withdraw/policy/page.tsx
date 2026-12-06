import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import {
  ArrowLeft,
  ShieldCheck,
  Clock,
  AlertTriangle,
  Wallet,
  CalendarClock,
  Scale,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Withdrawal Policy | NotoLoop',
  description:
    'Money Withdrawal Request Policy: eligibility, 15-day credit holding period, 48–72 hour processing, 7-day claim window, and terms.',
};

export default function WithdrawalPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/account/withdraw"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#003366] transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-slate-400" />
          <span>Back to Withdraw Earnings</span>
        </Link>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-[#003366]/10 text-[#003366] border border-[#003366]/20">
          <ShieldCheck className="w-3.5 h-3.5 text-[#84CC16]" />
          <span>Official Payout Policy</span>
        </span>
      </div>

      {/* Main Policy Document Card */}
      <div className="rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
        {/* Hero Header */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-[#003366] via-[#0B1B3D] to-[#002244] text-white space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold text-[#8BD81B]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>NotoLoop Bangladesh • Student Creator Terms</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Money Withdrawal Request Policy
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
            Please review the terms below carefully before raising any payout request from your NotoLoop virtual earnings balance.
          </p>
        </div>

        {/* Numbered Policy Rules */}
        <div className="p-6 sm:p-8 space-y-4">
          {/* Rule 1 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#003366] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
              <Wallet className="w-5 h-5 text-[#84CC16]" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded-md bg-[#003366] text-white text-[11px] font-black">
                  Rule 1
                </span>
                <h2 className="text-sm sm:text-base font-black text-[#0B1B3D]">
                  Minimum Balance (BDT 100) &amp; 15-Day Holding Period
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                A money withdrawal request can be raised only if your account has a minimum available balance of{' '}
                <strong className="text-[#0B1B3D]">BDT 100</strong> and{' '}
                <strong className="text-[#0B1B3D]">15 days</strong> must pass since the money was credited into your account.
              </p>
            </div>
          </div>

          {/* Rule 2 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-sky-50/70 border border-sky-200 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-sky-100 border border-sky-300 text-sky-800 flex items-center justify-center shrink-0 mt-0.5">
              <CalendarClock className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded-md bg-sky-700 text-white text-[11px] font-black">
                  Rule 2
                </span>
                <h2 className="text-sm sm:text-base font-black text-[#0B1B3D]">
                  48–72 Hour Payout Window &amp; 7-Day Payment Claiming Window
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                You will have a payment claiming window within{' '}
                <strong className="text-[#0B1B3D]">7 days</strong> if you did not receive your money within{' '}
                <strong className="text-[#0B1B3D]">48 to 72 hours</strong>. However, please also consider that unavoidable or uncertain issues might incur a payment delay.
              </p>
            </div>
          </div>

          {/* Rule 3 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
              <Scale className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded-md bg-amber-700 text-white text-[11px] font-black">
                  Rule 3
                </span>
                <h2 className="text-sm sm:text-base font-black text-[#0B1B3D]">
                  Policy Compliance, Cancellation &amp; Claim Forfeiture
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                <strong className="text-[#0B1B3D]">NotoLoop</strong> authority has full right to cancel any payment if a user violates this policy, or forfeit the payment issue if the user does not raise a claim within the 7-day claim window duration.
              </p>
            </div>
          </div>

          {/* Summary Notice */}
          <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200 text-rose-900 text-xs flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div className="space-y-1 leading-relaxed">
              <p className="font-bold">
                Acknowledgement Requirement
              </p>
              <p>
                By ticking the acknowledgement checkbox on the Withdraw Earnings page, you confirm that you have read, understood, and accepted all conditions above before submitting a withdrawal request.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Need help with a pending payout? Contact NotoLoop Support within 7 days.</span>
          </span>

          <Link
            href="/account/withdraw"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-extrabold transition-colors shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#84CC16]" />
            <span>Return to Withdraw Page</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
