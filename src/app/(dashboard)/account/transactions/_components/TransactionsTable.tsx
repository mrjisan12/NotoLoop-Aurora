'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Wallet,
  Search,
  Filter,
  CreditCard,
  Download,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { TableSkeleton } from '@/components/shared/Skeletons';
import { useGetTransactionsQuery } from '@/store/api/endpoints';

export const TransactionsTable: React.FC = () => {
  const { isLoggedIn } = useAuth();
  const [activeTab, setActiveTab] = useState<'all' | 'sold' | 'purchased' | 'withdrawals'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const { data: txData, isLoading } = useGetTransactionsQuery(undefined, {
    skip: !isLoggedIn,
  });

  if (isLoggedIn && isLoading) {
    return <TableSkeleton rows={5} />;
  }

  const allTransactions = (txData?.items || []).map((tx) => ({
    key: tx.id,
    id: tx.reference_code || tx.id,
    type:
      tx.kind === 'sale'
        ? 'sold'
        : tx.kind === 'withdrawal'
          ? 'withdrawal'
          : tx.kind === 'payment_attempt'
            ? 'checkout'
            : 'purchased',
    resourceTitle: tx.title,
    resourceSlug: tx.resource_slug || null,
    counterparty:
      tx.counterparty ||
      (tx.kind === 'sale'
        ? 'Buyer'
        : tx.kind === 'withdrawal'
          ? 'Payout'
          : tx.kind === 'payment_attempt'
            ? 'EPS Gateway'
            : 'Creator'),
    counterpartyRole: tx.kind.replace('_', ' '),
    paymentMethod:
      tx.payment_method ||
      (tx.kind === 'withdrawal' ? 'Payout' : 'EPS'),
    amount: tx.amount,
    status: tx.status,
    date: tx.created_at.slice(0, 10),
  }));

  const availableBalance = txData?.account_balance ?? 0;

  const filteredTransactions = allTransactions.filter((tx) => {
    if (activeTab === 'sold' && tx.type !== 'sold') return false;
    if (activeTab === 'purchased' && tx.type !== 'purchased' && tx.type !== 'checkout') return false;
    if (activeTab === 'withdrawals' && tx.type !== 'withdrawal') return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        tx.id.toLowerCase().includes(q) ||
        tx.resourceTitle.toLowerCase().includes(q) ||
        tx.counterparty.toLowerCase().includes(q) ||
        tx.paymentMethod.toLowerCase().includes(q) ||
        tx.status.toLowerCase().includes(q)
      );
    }

    return true;
  });

  const totalEarnings = allTransactions
    .filter((t) => t.type === 'sold')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalSpent = allTransactions
    .filter((t) => t.type === 'purchased' && t.status.toLowerCase() === 'completed')
    .reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-6">
      {/* Top Header Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500">Account Balance</span>
            <div className="text-xl sm:text-2xl font-black text-[#0B1B3D] mt-1">
              ৳{availableBalance.toLocaleString('en-US')}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#0B1B3D] border border-slate-200 flex items-center justify-center shrink-0">
            <Wallet className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500">Total Earned from Sales</span>
            <div className="text-xl sm:text-2xl font-black text-lime-700 mt-1">
              +৳{totalEarnings}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-lime-50 text-lime-700 border border-lime-200 flex items-center justify-center shrink-0">
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500">Total Spent on Purchases</span>
            <div className="text-xl sm:text-2xl font-black text-[#003366] mt-1">
              -৳{totalSpent}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#003366] border border-slate-200 flex items-center justify-center shrink-0">
            <ArrowDownLeft className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-5">
        {/* Controls: Filter Tabs & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          {/* Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200/80 overflow-x-auto scrollbar-none w-full sm:w-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${activeTab === 'all'
                ? 'bg-[#0B1B3D] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#0B1B3D]'
                }`}
            >
              All Transactions ({allTransactions.length})
            </button>
            <button
              onClick={() => setActiveTab('sold')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${activeTab === 'sold'
                ? 'bg-[#0B1B3D] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#0B1B3D]'
                }`}
            >
              Selling (Earnings)
            </button>
            <button
              onClick={() => setActiveTab('purchased')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${activeTab === 'purchased'
                ? 'bg-[#0B1B3D] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#0B1B3D]'
                }`}
            >
              Buying (Purchases)
            </button>
            <button
              onClick={() => setActiveTab('withdrawals')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${activeTab === 'withdrawals'
                ? 'bg-[#0B1B3D] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#0B1B3D]'
                }`}
            >
              Withdrawals
            </button>
          </div>

          {/* Search input */}
          <div className="relative flex items-center w-full sm:w-60">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by ID, note, buyer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:border-[#0B1B3D] focus:ring-2 focus:ring-[#0B1B3D]/10 transition-all w-full"
            />
          </div>
        </div>

        {/* Table representation with horizontal scroll */}
        <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
          <table className="w-full text-left text-xs min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                <th className="pb-3 pl-2">Txn ID &amp; Date</th>
                <th className="pb-3">Resource</th>
                <th className="pb-3 text-center">Type</th>
                <th className="pb-3">Counterparty</th>
                <th className="pb-3 text-center">Method</th>
                <th className="pb-3 text-right">Amount</th>
                <th className="pb-3 text-right pr-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-xs text-slate-400">
                    No transactions match this filter yet.
                  </td>
                </tr>
              ) : filteredTransactions.map((tx) => {
                const isSold = tx.type === 'sold';
                const isWithdrawal = tx.type === 'withdrawal';
                const isCheckout = tx.type === 'checkout';
                const statusLower = tx.status.toLowerCase();
                const statusBadgeClass =
                  statusLower === 'completed' || statusLower === 'complete' || statusLower === 'success'
                    ? 'bg-lime-50 text-lime-800 border-lime-200'
                    : statusLower === 'failed' || statusLower === 'cancelled' || statusLower === 'rejected'
                      ? 'bg-red-50 text-red-700 border-red-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200';

                return (
                  <tr
                    key={tx.key}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    {/* ID & Date */}
                    <td className="py-3.5 pl-2">
                      <div className="font-mono font-bold text-slate-800">
                        {tx.id}
                      </div>
                      <div className="text-[10px] text-slate-400">{tx.date}</div>
                    </td>

                    {/* Resource Title */}
                    <td className="py-3.5 max-w-[220px]">
                      {tx.resourceSlug ? (
                        <Link
                          href={`/resources/${tx.resourceSlug}`}
                          className="font-bold text-[#0B1B3D] hover:text-[#003366] hover:underline truncate block"
                        >
                          {tx.resourceTitle}
                        </Link>
                      ) : (
                        <span className="font-bold text-[#0B1B3D] truncate block">
                          {tx.resourceTitle}
                        </span>
                      )}
                    </td>

                    {/* Type Badge */}
                    <td className="py-3.5 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${isSold
                          ? 'bg-lime-50 text-lime-800 border border-lime-200'
                          : isWithdrawal
                            ? 'bg-indigo-50 text-indigo-800 border border-indigo-200'
                            : isCheckout
                              ? 'bg-amber-50 text-amber-800 border border-amber-200'
                              : 'bg-slate-100 text-[#003366] border border-slate-200'
                          }`}
                      >
                        {isSold ? (
                          <>
                            <ArrowUpRight className="w-3 h-3 text-lime-700" />
                            <span>Sold</span>
                          </>
                        ) : isWithdrawal ? (
                          <>
                            <CreditCard className="w-3 h-3 text-indigo-700" />
                            <span>Withdrawal</span>
                          </>
                        ) : isCheckout ? (
                          <>
                            <ArrowDownLeft className="w-3 h-3 text-amber-700" />
                            <span>Checkout</span>
                          </>
                        ) : (
                          <>
                            <ArrowDownLeft className="w-3 h-3 text-[#003366]" />
                            <span>Purchased</span>
                          </>
                        )}
                      </span>
                    </td>

                    {/* Counterparty */}
                    <td className="py-3.5">
                      <div className="font-medium text-slate-800">
                        {tx.counterparty}
                      </div>
                      <div className="text-[10px] text-slate-400 capitalize">
                        {tx.counterpartyRole}
                      </div>
                    </td>

                    {/* Payment Method */}
                    <td className="py-3.5 text-center">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold text-[10px] border border-slate-200">
                        {tx.paymentMethod}
                      </span>
                    </td>

                    {/* Amount */}
                    <td className="py-3.5 text-right">
                      <span
                        className={`font-black text-sm ${isSold
                          ? 'text-lime-700'
                          : isCheckout && statusLower !== 'success'
                            ? 'text-slate-500'
                            : 'text-[#003366]'
                          }`}
                      >
                        {isSold ? `+৳${tx.amount}` : `-৳${tx.amount}`}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 text-right pr-2">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full border text-[10px] font-bold capitalize ${statusBadgeClass}`}
                      >
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

