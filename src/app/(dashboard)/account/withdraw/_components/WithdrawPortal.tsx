'use client';

import React, { useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  Wallet,
  Clock,
  CheckCircle2,
  Send,
  AlertCircle,
  ArrowUpRight,
  Landmark,
  Smartphone,
  ShieldCheck,
  Sparkles,
  History,
  Info,
  Check,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { CURRENT_USER } from '@/constants/mockData';
import { MockUser } from '@/lib/mockUsers';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import {
  MIN_WITHDRAW_AMOUNT,
  WithdrawHistoryItem,
  WithdrawStatus,
  addWithdrawRecord,
  calculateWithdrawBalances,
  getServerWithdrawSnapshot,
  getWithdrawSnapshot,
  subscribeWithdrawStore,
} from '@/lib/withdrawals';

function maskAccountNumber(raw?: string): string {
  if (!raw) return 'Not set';
  const cleaned = raw.trim();
  if (cleaned.length <= 5) return cleaned;
  return `${cleaned.slice(0, 5)}***${cleaned.slice(-3)}`;
}

export const WithdrawPortal: React.FC = () => {
  const { user } = useAuth();
  const activeUser: Partial<MockUser> = user || CURRENT_USER;

  const withdrawSnapshot = useSyncExternalStore(
    subscribeWithdrawStore,
    getWithdrawSnapshot,
    getServerWithdrawSnapshot
  );
  const { history } = withdrawSnapshot;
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
  const historySectionRef = useRef<HTMLDivElement>(null);

  // Virtual earnings & balance calculation
  const totalEarned = activeUser.metrics?.total_selling_amount ?? 0;

  const { sentTotal, approvedTotal, pendingTotal, availableBalance } = useMemo(
    () => calculateWithdrawBalances(totalEarned, withdrawSnapshot),
    [totalEarned, withdrawSnapshot]
  );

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

    setPendingDraftAmount(Math.floor(parsedAmount));
    setModalPhase('confirm');
  };

  const handleConfirmWithdraw = () => {
    if (!pendingDraftAmount) return;

    const cleanAmount = pendingDraftAmount;
    const now = new Date();
    const formattedTime = now.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    const newId = `WD-${Math.floor(20500 + (now.getTime() % 9000))}`;

    const newRecord: WithdrawHistoryItem = {
      id: newId,
      requestedAt: formattedTime,
      amount: cleanAmount,
      method: configuredMethod.method,
      accountLabel: configuredMethod.accountLabel,
      status: 'Pending',
      timelineNote: noteInput.trim()
        ? `Submitted (${noteInput.trim()}) • Waiting for Admin approval`
        : 'Waiting for Admin approval (4–6 hrs payout after approval)',
    };

    addWithdrawRecord(newRecord);
    setStatusFilter('All');
    setNoteInput('');
    setAmountInput(
      availableBalance - cleanAmount >= MIN_WITHDRAW_AMOUNT
        ? String(Math.min(500, availableBalance - cleanAmount))
        : ''
    );
    setSuccessBanner(
      `Withdrawal request ${newId} for ৳${cleanAmount.toLocaleString()} submitted! Once approved by Admin, funds will reach your ${configuredMethod.method} account within 4–6 hours.`
    );
    setSubmittedInfo({
      id: newId,
      amount: cleanAmount,
      method: configuredMethod.method,
    });
    setModalPhase('submitted');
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
      Pending: history.filter((h) => h.status === 'Pending').length,
      Approved: history.filter((h) => h.status === 'Approved').length,
      Sent: history.filter((h) => h.status === 'Sent').length,
    }),
    [history]
  );

  const renderStatusBadge = (status: WithdrawStatus) => {
    if (status === 'Pending') {
      return (
        <div className="inline-flex flex-col items-end gap-0.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-900 border-2 border-amber-300 shadow-xs ring-2 ring-amber-200/60">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <Clock className="w-3.5 h-3.5 text-amber-700" />
            <span>Pending</span>
          </span>
          <span className="text-[10px] font-semibold text-amber-700">
            Admin review queued
          </span>
        </div>
      );
    }

    if (status === 'Approved') {
      return (
        <div className="inline-flex flex-col items-end gap-0.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-sky-100 text-sky-900 border-2 border-sky-300 shadow-xs ring-2 ring-sky-200/60">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-700" />
            <span>Approved</span>
          </span>
          <span className="text-[10px] font-semibold text-sky-700">
            Arriving in 4–6 hrs
          </span>
        </div>
      );
    }

    return (
      <div className="inline-flex flex-col items-end gap-0.5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-900 border-2 border-emerald-300 shadow-xs ring-2 ring-emerald-200/60">
          <Send className="w-3.5 h-3.5 text-emerald-700" />
          <span>Sent</span>
        </span>
        <span className="text-[10px] font-semibold text-emerald-700">
          Credited to account
        </span>
      </div>
    );
  };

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

        {/* Pending + Approved in Queue */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-slate-500">Pending &amp; Approved</span>
              <div className="text-xl sm:text-2xl font-black text-amber-700 mt-1">
                ৳{(pendingTotal + approvedTotal).toLocaleString()}
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3">
            Pending: <strong className="text-amber-800">৳{pendingTotal.toLocaleString()}</strong> • Approved: <strong className="text-sky-800">৳{approvedTotal.toLocaleString()}</strong>
          </p>
        </div>

        {/* Total Sent / Disbursed */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-slate-500">Total Paid</span>
              <div className="text-xl sm:text-2xl font-black text-emerald-700 mt-1">
                ৳{sentTotal.toLocaleString()}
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
                Minimum withdrawal is <strong className="text-[#0B1B3D]">৳100</strong>. Funds are sent within <strong className="text-[#003366]">4–6 hours</strong> after Admin approval.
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

            {/* 4-6 Hours Payout Guarantee Callout */}
            <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-xs flex items-start gap-2.5">
              <Info className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                After you submit a withdrawal request, our Admin team reviews and approves it. Once{' '}
                <strong>Approved</strong>, your payout is sent to your configured{' '}
                <strong>{configuredMethod.method}</strong> account within{' '}
                <strong>4–6 hours</strong>, and the status turns <strong>Sent</strong>.
              </span>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={!canSubmitRequest}
            >
              Request Withdraw{parsedAmount >= MIN_WITHDRAW_AMOUNT && meetsMinimumRequirement ? ` (৳${Math.floor(parsedAmount).toLocaleString()})` : ''}
            </Button>
          </form>
        </div>

        {/* Right: How Payout & Approval Statuses Work */}
        <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <h2 className="text-base font-black text-[#0B1B3D]">
                How Withdrawal Approval Works
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Track every request clearly across all three stages.
              </p>
            </div>

            <div className="space-y-3">
              {/* Stage 1: Pending */}
              <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-100 border border-amber-300 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-100 text-amber-900 border border-amber-300">
                      1. Pending
                    </span>
                    <span className="text-[11px] font-bold text-amber-900">
                      Request Submitted
                    </span>
                  </div>
                  <p className="text-[11px] text-amber-900/80 leading-relaxed">
                    You submit a payout request (minimum ৳100). The amount is held safely while Admin verifies your earnings.
                  </p>
                </div>
              </div>

              {/* Stage 2: Approved */}
              <div className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-100 border border-sky-300 text-sky-800 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-sky-100 text-sky-900 border border-sky-300">
                      2. Approved
                    </span>
                    <span className="text-[11px] font-bold text-sky-900">
                      Disbursement Queued (4–6 hrs)
                    </span>
                  </div>
                  <p className="text-[11px] text-sky-900/80 leading-relaxed">
                    Admin Panel approves your request. Payout transfer to your setup payment method completes within <strong>4–6 hours</strong>.
                  </p>
                </div>
              </div>

              {/* Stage 3: Sent */}
              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 border border-emerald-300 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5">
                  <Send className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-300">
                      3. Sent
                    </span>
                    <span className="text-[11px] font-bold text-emerald-900">
                      Money Delivered
                    </span>
                  </div>
                  <p className="text-[11px] text-emerald-900/80 leading-relaxed">
                    Once the money reaches your bKash, Nagad, or Bank Account, the status automatically becomes <strong>Sent</strong> with a transaction reference.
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#003366]/10 text-[#003366] flex items-center justify-center shrink-0">
              <History className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-black text-[#0B1B3D]">
                Withdrawal Request History
              </h2>
              <p className="text-[11px] text-slate-500">
                Complete log of your withdrawal requests and highlighted approval statuses
              </p>
            </div>
          </div>

          {/* Highlighted Status Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200/80 overflow-x-auto scrollbar-none">
            {(['All', 'Pending', 'Approved', 'Sent'] as const).map((tab) => {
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
          <table className="w-full text-left text-xs min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                <th className="pb-3 pl-2">Request ID &amp; Date</th>
                <th className="pb-3">Payout Method</th>
                <th className="pb-3">Processing Note / Ref</th>
                <th className="pb-3 text-right">Amount</th>
                <th className="pb-3 text-right pr-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredHistory.map((item) => (
                <tr
                  key={item.id}
                  className={`transition-colors ${item.status === 'Pending'
                    ? 'bg-amber-50/25 hover:bg-amber-50/50'
                    : item.status === 'Approved'
                      ? 'bg-sky-50/25 hover:bg-sky-50/50'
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

                  <td className="py-3.5 max-w-[260px]">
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
                Once confirmed, your request enters <strong>Pending</strong> status for Admin approval. After approval, funds will reach your{' '}
                <strong>{configuredMethod.method}</strong> account within <strong>4–6 hours</strong>.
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
                  <strong>৳{submittedInfo.amount.toLocaleString()}</strong> submitted! Once approved by Admin, funds will reach your{' '}
                  <strong>{submittedInfo.method}</strong> account within <strong>4–6 hours</strong>.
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
    </div>
  );
};
