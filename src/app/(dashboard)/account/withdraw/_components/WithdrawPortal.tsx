'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Wallet,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Landmark,
  Smartphone,
  ShieldCheck,
  Sparkles,
  History,
  Info,
  Check,
  Loader2,
  ZoomIn,
  X,
  FileCheck2,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { WithdrawPortalSkeleton } from '@/components/shared/Skeletons';
import { resolveMediaUrl } from '@/lib/apiConfig';
import {
  useCreateWithdrawalMutation,
  useGetWithdrawalsQuery,
} from '@/store/api/endpoints';
import { CURRENT_USER } from '@/constants/mockData';
import { MockUser } from '@/lib/mockUsers';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import {
  MIN_WITHDRAW_AMOUNT,
  WithdrawHistoryItem,
  WithdrawStatus,
} from '@/lib/withdrawals';

function maskAccountNumber(raw?: string): string {
  if (!raw) return 'Not set';
  const cleaned = raw.trim();
  if (cleaned.length <= 5) return cleaned;
  return `${cleaned.slice(0, 5)}***${cleaned.slice(-3)}`;
}

export const WithdrawPortal: React.FC = () => {
  const { user, isLoggedIn } = useAuth();
  const activeUser: Partial<MockUser> = user || CURRENT_USER;

  const { data: withdrawalsData, isLoading } = useGetWithdrawalsQuery(undefined, {
    skip: !isLoggedIn,
  });
  const [createWithdrawal] = useCreateWithdrawalMutation();

  const history: WithdrawHistoryItem[] = useMemo(
    () =>
      (withdrawalsData?.items || []).map((w) => ({
        id: w.reference_code,
        requestedAt: w.created_at.slice(0, 10),
        amount: w.amount,
        method: (w.payout_method === 'Nagad' || w.payout_method === 'Bank Account'
          ? w.payout_method
          : 'bKash') as WithdrawHistoryItem['method'],
        accountLabel: w.payout_account,
        status: w.status as WithdrawStatus,
        proofImageUrl: resolveMediaUrl(w.proof_image_url) || undefined,
        timelineNote: w.admin_note || `Status: ${w.status}`,
      })),
    [withdrawalsData]
  );

  const [amountInput, setAmountInput] = useState<string>('500');
  const [noteInput, setNoteInput] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'All' | WithdrawStatus>('All');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successBanner, setSuccessBanner] = useState<string | null>(null);
  const [modalPhase, setModalPhase] = useState<'closed' | 'confirm' | 'submitted'>('closed');
  const [pendingDraftAmount, setPendingDraftAmount] = useState<number | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<{
    id: string;
    amount: number;
    method: string;
  } | null>(null);
  const [selectedProof, setSelectedProof] = useState<WithdrawHistoryItem | null>(null);
  const [policyAccepted, setPolicyAccepted] = useState<boolean>(false);
  const historySectionRef = useRef<HTMLDivElement>(null);

  // Close proof lightbox on Escape
  useEffect(() => {
    if (!selectedProof) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProof(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProof]);

  // Virtual earnings & balance calculation from live backend wallet
  const availableBalance = withdrawalsData?.account_balance ?? activeUser.metrics?.total_selling_amount ?? 0;
  const completeTotal = useMemo(
    () => history.filter((h) => h.status === 'Complete').reduce((s, h) => s + h.amount, 0),
    [history]
  );
  const transferInProgressTotal = useMemo(
    () =>
      history
        .filter((h) => h.status === 'Transfer In Progress')
        .reduce((s, h) => s + h.amount, 0),
    [history]
  );
  const approvedTotal = useMemo(
    () =>
      history
        .filter((h) => h.status === 'Request Approved')
        .reduce((s, h) => s + h.amount, 0),
    [history]
  );
  const pendingTotal = useMemo(
    () =>
      history
        .filter((h) => h.status === 'Approval Pending')
        .reduce((s, h) => s + h.amount, 0),
    [history]
  );
  const inQueueTotal = pendingTotal + approvedTotal + transferInProgressTotal;
  const totalEarned = availableBalance + completeTotal + inQueueTotal;

  // Resolve configured payout method from user profile (fallback to demo bKash if viewing default CURRENT_USER)
  const configuredMethod = useMemo(() => {
    const storePayout = activeUser.store_info?.payout_method;
    const storeWallet = activeUser.store_info?.payout_wallet;
    const bank = activeUser.store_info?.bank_account || activeUser.bank_account;

    if (storePayout === 'Bank Account' && bank?.account_number) {
      return {
        isConfigured: true,
        method: 'Bank Account' as const,
        accountLabel: `${bank.bank_name || 'Bank Account'} • ${maskAccountNumber(bank.account_number)}`,
        detailText: `${bank.account_name} (${bank.branch_name || 'Main Branch'})`,
      };
    }

    if ((storePayout === 'bKash' || storePayout === 'Nagad') && storeWallet) {
      return {
        isConfigured: true,
        method: storePayout as 'bKash' | 'Nagad',
        accountLabel: `${storePayout} • ${maskAccountNumber(storeWallet)}`,
        detailText: `${storePayout} Mobile Wallet (${storeWallet})`,
      };
    }

    if (!user && CURRENT_USER.id === 'usr_seller_02') {
      return {
        isConfigured: true,
        method: 'bKash' as const,
        accountLabel: 'bKash Personal • 01794***910',
        detailText: 'bKash Personal Wallet (01794882910)',
      };
    }

    return {
      isConfigured: false,
      method: 'bKash' as const,
      accountLabel: 'No payment method configured',
      detailText: 'Configure your bKash, Nagad, or Bank Account in Profile Settings first.',
    };
  }, [activeUser, user]);

  const meetsMinimumRequirement = availableBalance >= MIN_WITHDRAW_AMOUNT;
  const canSubmitRequest = configuredMethod.isConfigured && meetsMinimumRequirement;

  const parsedAmount = Number(amountInput);
  const quickAmounts = [100, 500, 1000, 2000];

  const handleRequestWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessBanner(null);

    if (!configuredMethod.isConfigured) {
      setErrorMsg('Please set up your receiving payment method in Profile & Store Settings before requesting a payout.');
      return;
    }

    if (!meetsMinimumRequirement) {
      setErrorMsg(`Minimum withdrawable balance is ৳${MIN_WITHDRAW_AMOUNT}. Earn more from note sales to unlock withdrawals.`);
      return;
    }

    if (!Number.isFinite(parsedAmount) || parsedAmount < MIN_WITHDRAW_AMOUNT) {
      setErrorMsg(`Minimum withdrawal amount is ৳${MIN_WITHDRAW_AMOUNT}.`);
      return;
    }

    if (parsedAmount > availableBalance) {
      setErrorMsg(`Requested amount (৳${parsedAmount.toLocaleString()}) exceeds your available balance (৳${availableBalance.toLocaleString()}).`);
      return;
    }

    if (!policyAccepted) {
      setErrorMsg('Please read and acknowledge the Money Withdrawal Request Policy before submitting.');
      return;
    }

    setPendingDraftAmount(Math.floor(parsedAmount));
    setModalPhase('confirm');
  };

  const handleConfirmWithdraw = async () => {
    if (!pendingDraftAmount) return;

    const cleanAmount = pendingDraftAmount;
    try {
      const res = await createWithdrawal({
        amount: cleanAmount,
        policy_acknowledged: policyAccepted,
      }).unwrap();
      const newId = res.data.reference_code;
      setStatusFilter('All');
      setPolicyAccepted(false);
      setNoteInput('');
      setAmountInput(
        availableBalance - cleanAmount >= MIN_WITHDRAW_AMOUNT
          ? String(Math.min(500, availableBalance - cleanAmount))
          : ''
      );
      setSuccessBanner(
        `Withdrawal request ${newId} for ৳${cleanAmount.toLocaleString()} submitted! Once approved by Admin, funds are processed within 48–72 hours to your ${configuredMethod.method} account.`
      );
      setSubmittedInfo({
        id: newId,
        amount: cleanAmount,
        method: configuredMethod.method,
      });
      setModalPhase('submitted');
    } catch (err) {
      const apiErr = err as { data?: { message?: string; detail?: string } };
      setModalPhase('closed');
      setErrorMsg(
        apiErr?.data?.message || apiErr?.data?.detail || 'Could not submit withdrawal request.'
      );
    }
  };

  const handleCloseModal = () => {
    const wasSubmitted = modalPhase === 'submitted';
    setModalPhase('closed');
    setPendingDraftAmount(null);
    if (wasSubmitted) {
      setTimeout(() => {
        historySectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 80);
    }
  };

  const filteredHistory = useMemo(() => {
    if (statusFilter === 'All') return history;
    return history.filter((item) => item.status === statusFilter);
  }, [history, statusFilter]);

  const counts = useMemo(
    () => ({
      All: history.length,
      'Approval Pending': history.filter((h) => h.status === 'Approval Pending').length,
      'Request Approved': history.filter((h) => h.status === 'Request Approved').length,
      'Transfer In Progress': history.filter((h) => h.status === 'Transfer In Progress').length,
      Complete: history.filter((h) => h.status === 'Complete').length,
    }),
    [history]
  );

  const renderStatusBadge = (status: WithdrawStatus) => {
    if (status === 'Approval Pending') {
      return (
        <div className="inline-flex flex-col items-end gap-0.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-amber-100 text-amber-900 border-2 border-amber-300 shadow-xs ring-2 ring-amber-200/60 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <Clock className="w-3.5 h-3.5 text-amber-700" />
            <span>Approval Pending</span>
          </span>
          <span className="text-[10px] font-semibold text-amber-700">
            Admin review queued
          </span>
        </div>
      );
    }

    if (status === 'Request Approved') {
      return (
        <div className="inline-flex flex-col items-end gap-0.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-sky-100 text-sky-900 border-2 border-sky-300 shadow-xs ring-2 ring-sky-200/60 whitespace-nowrap">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-700" />
            <span>Request Approved</span>
          </span>
          <span className="text-[10px] font-semibold text-sky-700">
            Queued for payout
          </span>
        </div>
      );
    }

    if (status === 'Transfer In Progress') {
      return (
        <div className="inline-flex flex-col items-end gap-0.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-indigo-100 text-indigo-900 border-2 border-indigo-300 shadow-xs ring-2 ring-indigo-200/60 whitespace-nowrap">
            <Loader2 className="w-3.5 h-3.5 text-indigo-700 animate-spin" />
            <span>Transfer In Progress</span>
          </span>
          <span className="text-[10px] font-semibold text-indigo-700">
            Arriving in 4–6 hrs
          </span>
        </div>
      );
    }

    return (
      <div className="inline-flex flex-col items-end gap-0.5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-900 border-2 border-emerald-300 shadow-xs ring-2 ring-emerald-200/60 whitespace-nowrap">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
          <span>Complete</span>
        </span>
        <span className="text-[10px] font-semibold text-emerald-700">
          Credited to account
        </span>
      </div>
    );
  };

  if (isLoggedIn && isLoading) {
    return <WithdrawPortalSkeleton />;
  }

  return (
    <div className="space-y-6">
      {/* Top Virtual Wallet & Balance Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Highlighted Available Balance Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#003366] via-[#0B1B3D] to-[#002244] text-white shadow-md relative overflow-hidden">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-lime-300">
                Available Balance
              </span>
              <div className="text-2xl sm:text-3xl font-black mt-1 tracking-tight">
                ৳{availableBalance.toLocaleString()}
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
              <Wallet className="w-5 h-5 text-[#84CC16]" />
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-white/15 flex items-center justify-between text-[11px]">
            <span className="text-slate-200 font-medium">Min. Withdraw: ৳{MIN_WITHDRAW_AMOUNT}</span>
            {meetsMinimumRequirement ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#84CC16]/20 text-lime-300 font-bold border border-[#84CC16]/40">
                <Check className="w-3 h-3" /> Eligible
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 font-bold border border-amber-300/30">
                Locked (&lt; ৳100)
              </span>
            )}
          </div>
        </div>

        {/* Lifetime Virtual Earnings */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-slate-500">Total Note Earnings</span>
              <div className="text-xl sm:text-2xl font-black text-[#0B1B3D] mt-1">
                ৳{totalEarned.toLocaleString()}
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-lime-50 text-lime-700 border border-lime-200 flex items-center justify-center shrink-0">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3">
            Cumulative virtual revenue earned from your published notes.
          </p>
        </div>

        {/* Pending + Approved + Transfer In Progress */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-slate-500">Processing Queue</span>
              <div className="text-xl sm:text-2xl font-black text-amber-700 mt-1">
                ৳{inQueueTotal.toLocaleString()}
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3 leading-relaxed">
            Pending: <strong className="text-amber-800">৳{pendingTotal.toLocaleString()}</strong> • Approved: <strong className="text-sky-800">৳{approvedTotal.toLocaleString()}</strong> • Transferring: <strong className="text-indigo-800">৳{transferInProgressTotal.toLocaleString()}</strong>
          </p>
        </div>

        {/* Total Complete / Paid */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-slate-500">Total Paid (Complete)</span>
              <div className="text-xl sm:text-2xl font-black text-emerald-700 mt-1">
                ৳{completeTotal.toLocaleString()}
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3">
            Successfully delivered to your bKash, Nagad, or Bank account.
          </p>
        </div>
      </div>

      {/* Main Content Split: Request Form + Payout Process Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Request Withdrawal Form */}
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base sm:text-lg font-black text-[#0B1B3D]">
                Request Withdrawal
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Minimum withdrawal is <strong className="text-[#0B1B3D]">BDT 100</strong>. Funds are processed within <strong className="text-[#003366]">48 to 72 hours</strong> after approval.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-lime-50 text-lime-800 border border-lime-200 shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-[#84CC16]" />
              0% Fee
            </span>
          </div>

          {successBanner && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-start gap-2.5 animate-in fade-in duration-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p>{successBanner}</p>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Setup Payment Method Preview */}
          <div
            className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${configuredMethod.isConfigured
              ? 'bg-slate-50 border-slate-200'
              : 'bg-amber-50 border-amber-200'
              }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${configuredMethod.isConfigured
                  ? 'bg-[#003366] text-white'
                  : 'bg-amber-100 text-amber-700'
                  }`}
              >
                {configuredMethod.method === 'Bank Account' ? (
                  <Landmark className="w-5 h-5" />
                ) : (
                  <Smartphone className="w-5 h-5" />
                )}
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                  Configured Payout Destination
                </span>
                <p className="text-xs sm:text-sm font-extrabold text-[#0B1B3D]">
                  {configuredMethod.accountLabel}
                </p>
                <p className="text-[11px] text-slate-500">
                  {configuredMethod.detailText}
                </p>
              </div>
            </div>

            <Link
              href="/account/profile"
              className="text-xs font-bold text-[#003366] hover:text-[#84CC16] whitespace-nowrap underline underline-offset-2 shrink-0"
            >
              {configuredMethod.isConfigured ? 'Change Method →' : 'Setup Payout Method →'}
            </Link>
          </div>

          {/* Minimum Balance Gate Warning if < 100 */}
          {!meetsMinimumRequirement && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                Your available virtual balance is <strong>৳{availableBalance.toLocaleString()}</strong>. You need at least{' '}
                <strong>৳{MIN_WITHDRAW_AMOUNT}</strong> in available earnings to submit a withdrawal request.
              </span>
            </div>
          )}

          {/* Amount Input & Submit */}
          <form onSubmit={handleRequestWithdraw} className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="withdraw-amount"
                  className="text-xs font-bold text-[#0B1B3D]"
                >
                  Withdrawal Amount (BDT ৳) *
                </label>
                <span className="text-[11px] text-slate-500">
                  Max available: <strong className="text-[#0B1B3D]">৳{availableBalance.toLocaleString()}</strong>
                </span>
              </div>

              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-black text-slate-500">
                  ৳
                </span>
                <input
                  id="withdraw-amount"
                  type="number"
                  min={MIN_WITHDRAW_AMOUNT}
                  max={availableBalance > 0 ? availableBalance : undefined}
                  step={1}
                  placeholder={`Minimum ৳${MIN_WITHDRAW_AMOUNT}`}
                  value={amountInput}
                  onChange={(e) => {
                    setAmountInput(e.target.value);
                    setErrorMsg(null);
                  }}
                  disabled={!canSubmitRequest}
                  className="w-full pl-8 pr-20 py-2.5 text-sm font-bold rounded-xl border border-slate-200 bg-slate-50 text-[#0B1B3D] focus:bg-white focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-[#003366]/15 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                />
                {availableBalance >= MIN_WITHDRAW_AMOUNT && (
                  <button
                    type="button"
                    onClick={() => {
                      setAmountInput(String(availableBalance));
                      setErrorMsg(null);
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-[#003366]/10 hover:bg-[#003366] text-[#003366] hover:text-white text-[11px] font-extrabold transition-colors cursor-pointer"
                  >
                    Max
                  </button>
                )}
              </div>

              {/* Quick Select Amount Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {quickAmounts.map((preset) => {
                  const disabled = availableBalance < preset;
                  const isSelected = Number(amountInput) === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      disabled={disabled || !configuredMethod.isConfigured}
                      onClick={() => {
                        setAmountInput(String(preset));
                        setErrorMsg(null);
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${isSelected
                        ? 'bg-[#003366] text-white border-[#003366]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#003366]'
                        }`}
                    >
                      ৳{preset.toLocaleString()}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="withdraw-note"
                className="text-xs font-bold text-[#0B1B3D]"
              >
                Optional Note for Admin
              </label>
              <input
                id="withdraw-note"
                type="text"
                placeholder="e.g., Monthly note earnings payout"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                disabled={!canSubmitRequest}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-[#003366]/10 disabled:opacity-60 transition-all"
              />
            </div>

            {/* Withdrawal Policy Acknowledgement Checkbox */}
            <label
              htmlFor="withdraw-policy-ack"
              className={`flex items-start gap-2.5 p-3.5 rounded-xl border cursor-pointer transition-all select-none ${
                policyAccepted
                  ? 'bg-emerald-50/60 border-emerald-300 text-emerald-950'
                  : 'bg-amber-50/60 border-amber-200 hover:border-[#003366] text-[#0B1B3D]'
              }`}
            >
              <input
                id="withdraw-policy-ack"
                type="checkbox"
                checked={policyAccepted}
                onChange={(e) => {
                  setPolicyAccepted(e.target.checked);
                  setErrorMsg(null);
                }}
                disabled={!canSubmitRequest}
                className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#003366] focus:ring-[#84CC16] cursor-pointer shrink-0"
              />
              <span className="text-xs font-bold leading-snug">
                I have read, understood, and acknowledged the{' '}
                <Link
                  href="/account/withdraw/policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 text-[#003366] font-extrabold underline hover:text-[#009CD4]"
                >
                  <span>Withdrawal Policy</span>
                  <ExternalLink className="w-3 h-3 inline shrink-0" />
                </Link>
              </span>
            </label>

            <div className="space-y-1.5">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                disabled={!canSubmitRequest || !policyAccepted}
              >
                Request Withdraw{parsedAmount >= MIN_WITHDRAW_AMOUNT && meetsMinimumRequirement ? ` (৳${Math.floor(parsedAmount).toLocaleString()})` : ''}
              </Button>
              {canSubmitRequest && !policyAccepted && (
                <p className="text-[11px] text-center font-semibold text-amber-700">
                  Please acknowledge the Withdrawal Policy checkbox above to submit your request.
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Right: 4-Stage Payout Lifecycle */}
        <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div>
              <h2 className="text-base font-black text-[#0B1B3D]">
                How Withdrawal Approval Works
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Track every request clearly across all four stages.
              </p>
            </div>

            <div className="space-y-2.5">
              {/* Stage 1: Approval Pending */}
              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-100 border border-amber-300 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-900 border border-amber-300">
                    1. Approval Pending
                  </span>
                  <p className="text-[11px] text-amber-900/85 leading-relaxed">
                    Request submitted (minimum ৳100) and queued for Admin review.
                  </p>
                </div>
              </div>

              {/* Stage 2: Request Approved */}
              <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-200 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-100 border border-sky-300 text-sky-800 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-sky-100 text-sky-900 border border-sky-300">
                    2. Request Approved
                  </span>
                  <p className="text-[11px] text-sky-900/85 leading-relaxed">
                    Admin Panel verified your earnings and approved the payout request.
                  </p>
                </div>
              </div>

              {/* Stage 3: Transfer In Progress */}
              <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-200 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 border border-indigo-300 text-indigo-800 flex items-center justify-center shrink-0 mt-0.5">
                  <Loader2 className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-100 text-indigo-900 border border-indigo-300">
                    3. Transfer In Progress
                  </span>
                  <p className="text-[11px] text-indigo-900/85 leading-relaxed">
                    Disbursement is underway to your setup account (normally arrives within <strong>48–72 hours</strong>).
                  </p>
                </div>
              </div>

              {/* Stage 4: Complete */}
              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 border border-emerald-300 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5">
                  <FileCheck2 className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-300">
                    4. Complete
                  </span>
                  <p className="text-[11px] text-emerald-900/85 leading-relaxed">
                    Money credited and Admin uploads the transaction invoice image in the <strong>Proof</strong> column.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-center justify-between gap-2">
            <span>Need to update your bKash, Nagad, or Bank details?</span>
            <Link
              href="/account/profile"
              className="font-bold text-[#003366] hover:underline shrink-0"
            >
              Edit Profile →
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom: Demo Withdrawal History Table */}
      <div
        ref={historySectionRef}
        id="withdrawal-history"
        className="scroll-mt-24 p-4 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#003366]/10 text-[#003366] flex items-center justify-center shrink-0">
              <History className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-black text-[#0B1B3D]">
                Withdrawal Request History
              </h2>
              <p className="text-[11px] text-slate-500">
                Track all requests, highlighted statuses, and click any Proof invoice to zoom full screen
              </p>
            </div>
          </div>

          {/* Highlighted Status Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200/80 overflow-x-auto scrollbar-none">
            {(
              [
                'All',
                'Approval Pending',
                'Request Approved',
                'Transfer In Progress',
                'Complete',
              ] as const
            ).map((tab) => {
              const isActive = statusFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setStatusFilter(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${isActive
                    ? 'bg-[#0B1B3D] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1B3D]'
                    }`}
                >
                  {tab} ({counts[tab]})
                </button>
              );
            })}
          </div>
        </div>

        <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
          <table className="w-full text-left text-xs min-w-[820px]">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                <th className="pb-3 pl-2">Request ID &amp; Date</th>
                <th className="pb-3">Payout Method</th>
                <th className="pb-3">Processing Note / Ref</th>
                <th className="pb-3 text-right">Amount</th>
                <th className="pb-3 text-center">Proof</th>
                <th className="pb-3 text-right pr-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredHistory.map((item) => (
                <tr
                  key={item.id}
                  className={`transition-colors ${item.status === 'Approval Pending'
                    ? 'bg-amber-50/25 hover:bg-amber-50/50'
                    : item.status === 'Request Approved'
                      ? 'bg-sky-50/25 hover:bg-sky-50/50'
                      : item.status === 'Transfer In Progress'
                        ? 'bg-indigo-50/25 hover:bg-indigo-50/50'
                        : 'hover:bg-slate-50/70'
                    }`}
                >
                  <td className="py-3.5 pl-2">
                    <div className="font-mono font-extrabold text-[#0B1B3D]">
                      {item.id}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {item.requestedAt}
                    </div>
                  </td>

                  <td className="py-3.5">
                    <div className="inline-flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 font-bold text-[#003366] text-[11px]">
                        {item.method}
                      </span>
                      <span className="font-semibold text-slate-700">
                        {item.accountLabel}
                      </span>
                    </div>
                  </td>

                  <td className="py-3.5 max-w-[250px]">
                    <p className="text-slate-700 font-medium">{item.timelineNote}</p>
                    {item.referenceCode && (
                      <span className="inline-block mt-0.5 font-mono text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                        Ref: {item.referenceCode}
                      </span>
                    )}
                  </td>

                  <td className="py-3.5 text-right font-mono font-black text-sm text-[#0B1B3D]">
                    ৳{item.amount.toLocaleString()}
                  </td>

                  {/* Proof Column (Clickable Invoice Thumbnail) */}
                  <td className="py-3.5 text-center">
                    {item.proofImageUrl ? (
                      <button
                        type="button"
                        onClick={() => setSelectedProof(item)}
                        className="group inline-flex flex-col items-center gap-1 cursor-pointer focus:outline-none"
                        title={`View transaction proof invoice for ${item.id}`}
                      >
                        <div className="relative w-12 h-14 rounded-lg overflow-hidden border-2 border-slate-200 group-hover:border-[#003366] shadow-2xs transition-all bg-slate-50">
                          <Image
                            src={item.proofImageUrl}
                            alt={`Payout invoice proof for ${item.id}`}
                            fill
                            sizes="48px"
                            className="object-cover group-hover:scale-105 transition-transform"
                          />
                          <div className="absolute inset-0 bg-[#003366]/0 group-hover:bg-[#003366]/45 flex items-center justify-center transition-colors">
                            <ZoomIn className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-[#003366] group-hover:underline">
                          View Invoice
                        </span>
                      </button>
                    ) : (
                      <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-semibold text-slate-400 border border-slate-200/70">
                        Awaiting Proof
                      </span>
                    )}
                  </td>

                  <td className="py-3.5 pr-2 text-right">
                    {renderStatusBadge(item.status)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredHistory.length === 0 && (
            <div className="text-center py-10 text-slate-400 text-xs">
              No withdrawal requests found for the selected status.
            </div>
          )}
        </div>
      </div>

      {/* Confirmation & Submitted Popup Modal */}
      <Modal
        isOpen={modalPhase !== 'closed'}
        onClose={handleCloseModal}
        title={
          modalPhase === 'confirm'
            ? 'Confirm Withdrawal Request'
            : 'Withdrawal Request Submitted'
        }
        description={
          modalPhase === 'confirm'
            ? 'Please review your payout amount and destination before confirming.'
            : 'Your payout request has been queued for Admin Panel approval.'
        }
        maxWidth="md"
      >
        {modalPhase === 'confirm' && pendingDraftAmount !== null && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-semibold">Withdraw Amount</span>
                <span className="text-lg font-black text-[#0B1B3D]">
                  ৳{pendingDraftAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-200/80">
                <span className="text-slate-500 font-semibold">Payment Method</span>
                <span className="font-extrabold text-[#003366]">
                  {configuredMethod.accountLabel}
                </span>
              </div>
              {noteInput.trim() && (
                <div className="flex items-start justify-between gap-4 pt-2 border-t border-slate-200/80">
                  <span className="text-slate-500 font-semibold shrink-0">Admin Note</span>
                  <span className="font-semibold text-slate-700 text-right">
                    {noteInput.trim()}
                  </span>
                </div>
              )}
            </div>

            <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-xs flex items-start gap-2.5">
              <Info className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                Once confirmed, your request enters <strong>Approval Pending</strong> status for Admin approval. After approval, payout is processed to your{' '}
                <strong>{configuredMethod.method}</strong> account within <strong>48 to 72 hours</strong> per the acknowledged withdrawal policy.
              </span>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={handleCloseModal}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                onClick={handleConfirmWithdraw}
              >
                Confirm Withdraw
              </Button>
            </div>
          </div>
        )}

        {modalPhase === 'submitted' && submittedInfo && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div className="space-y-1 text-xs">
                <p className="font-bold text-emerald-950 leading-relaxed">
                  Withdrawal request <span className="font-mono">{submittedInfo.id}</span> for{' '}
                  <strong>৳{submittedInfo.amount.toLocaleString()}</strong> submitted! Once approved by Admin, payout is processed to your{' '}
                  <strong>{submittedInfo.method}</strong> account within <strong>48–72 hours</strong>.
                </p>
              </div>
            </div>

            <Button
              type="button"
              variant="primary"
              size="lg"
              fullWidth
              onClick={handleCloseModal}
            >
              Ok
            </Button>
          </div>
        )}
      </Modal>

      {/* Full-Screen Blurred Backdrop Proof Lightbox */}
      {selectedProof?.proofImageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Transaction proof for ${selectedProof.id}`}
          onClick={() => setSelectedProof(null)}
          className="fixed inset-0 z-50 bg-[#00172E]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full max-h-[92vh] bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden flex flex-col cursor-default animate-in zoom-in-95 duration-200"
          >
            {/* Top Lightbox Header */}
            <div className="px-5 py-3.5 bg-[#003366] text-white flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-sm font-black text-[#8BD81B]">
                    {selectedProof.id}
                  </span>
                  <span className="text-xs font-bold text-slate-200">
                    • ৳{selectedProof.amount.toLocaleString()} ({selectedProof.method})
                  </span>
                </div>
                {selectedProof.referenceCode && (
                  <p className="text-[11px] font-mono text-sky-200 truncate">
                    Admin Transaction Ref: {selectedProof.referenceCode}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedProof(null)}
                aria-label="Close invoice preview"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Enlarged Invoice Image */}
            <div className="p-4 sm:p-6 bg-slate-100 flex items-center justify-center overflow-auto">
              <Image
                src={selectedProof.proofImageUrl}
                alt={`Transaction invoice proof for ${selectedProof.id}`}
                width={760}
                height={960}
                priority
                className="max-h-[75vh] w-auto h-auto object-contain rounded-xl shadow-lg border border-slate-200 bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
