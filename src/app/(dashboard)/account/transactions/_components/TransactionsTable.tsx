'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Receipt,
  Search,
  Filter,
  CreditCard,
  Download,
} from 'lucide-react';
import { TRANSACTIONS_DATA } from '@/constants/mockData';
import { TransactionItem } from '@/types';

export const TransactionsTable: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'sold' | 'purchased'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = TRANSACTIONS_DATA.filter((tx) => {
    if (activeTab === 'sold' && tx.type !== 'sold') return false;
    if (activeTab === 'purchased' && tx.type !== 'purchased') return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        tx.id.toLowerCase().includes(q) ||
        tx.resourceTitle.toLowerCase().includes(q) ||
        tx.counterparty.toLowerCase().includes(q) ||
        tx.paymentMethod.toLowerCase().includes(q)
      );
    }

    return true;
  });

  const totalEarnings = TRANSACTIONS_DATA.filter((t) => t.type === 'sold').reduce(
    (acc, curr) => acc + curr.amount,
    0
  );

  const totalSpent = TRANSACTIONS_DATA.filter((t) => t.type === 'purchased').reduce(
    (acc, curr) => acc + curr.amount,
    0
  );

  return (
    <div className="space-y-6">
      {/* Top Header Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-[#13112c] border border-slate-200/90 dark:border-purple-900/30 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500">Total Transactions</span>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              {TRANSACTIONS_DATA.length} records
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center">
            <Receipt className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#13112c] border border-slate-200/90 dark:border-purple-900/30 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500">Selling Earnings</span>
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
              +৳{totalEarnings}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#13112c] border border-slate-200/90 dark:border-purple-900/30 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500">Resource Purchases</span>
            <div className="text-2xl font-black text-blue-600 dark:text-blue-400 mt-1">
              -৳{totalSpent}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center">
            <ArrowDownLeft className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#13112c] border border-slate-200/90 dark:border-purple-900/30 shadow-sm space-y-5">
        {/* Controls: Filter Tabs & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-[#0D0B21] border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-white dark:bg-[#181538] text-purple-600 dark:text-purple-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              All Transactions ({TRANSACTIONS_DATA.length})
            </button>
            <button
              onClick={() => setActiveTab('sold')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'sold'
                  ? 'bg-white dark:bg-[#181538] text-emerald-600 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Selling (Earnings)
            </button>
            <button
              onClick={() => setActiveTab('purchased')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'purchased'
                  ? 'bg-white dark:bg-[#181538] text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Buying (Purchases)
            </button>
          </div>

          {/* Search input */}
          <div className="relative flex items-center">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by ID, note, buyer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D0B21] text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-purple-500 w-full sm:w-60"
            />
          </div>
        </div>

        {/* Table representation */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="pb-3 pl-2">Txn ID &amp; Date</th>
                <th className="pb-3">Resource</th>
                <th className="pb-3 text-center">Type</th>
                <th className="pb-3">Counterparty</th>
                <th className="pb-3 text-center">Method</th>
                <th className="pb-3 text-right">Amount</th>
                <th className="pb-3 text-right pr-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {filteredTransactions.map((tx) => {
                const isSold = tx.type === 'sold';

                return (
                  <tr
                    key={tx.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-purple-950/20 transition-colors"
                  >
                    {/* ID & Date */}
                    <td className="py-3.5 pl-2">
                      <div className="font-mono font-bold text-slate-800 dark:text-slate-200">
                        {tx.id}
                      </div>
                      <div className="text-[10px] text-slate-400">{tx.date}</div>
                    </td>

                    {/* Resource Title */}
                    <td className="py-3.5 max-w-[200px]">
                      <span className="font-bold text-slate-900 dark:text-white truncate block">
                        {tx.resourceTitle}
                      </span>
                    </td>

                    {/* Type Badge */}
                    <td className="py-3.5 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          isSold
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                            : 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800'
                        }`}
                      >
                        {isSold ? (
                          <>
                            <ArrowUpRight className="w-3 h-3 text-emerald-600" />
                            <span>Sold</span>
                          </>
                        ) : (
                          <>
                            <ArrowDownLeft className="w-3 h-3 text-blue-600" />
                            <span>Purchased</span>
                          </>
                        )}
                      </span>
                    </td>

                    {/* Counterparty */}
                    <td className="py-3.5">
                      <div className="font-medium text-slate-800 dark:text-slate-200">
                        {tx.counterparty}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        @{tx.counterpartyUsername}
                      </div>
                    </td>

                    {/* Payment Method */}
                    <td className="py-3.5 text-center">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-[10px]">
                        {tx.paymentMethod}
                      </span>
                    </td>

                    {/* Amount */}
                    <td className="py-3.5 text-right">
                      <span
                        className={`font-black text-sm ${
                          isSold
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-blue-600 dark:text-blue-400'
                        }`}
                      >
                        {isSold ? `+৳${tx.amount}` : `-৳${tx.amount}`}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 text-right pr-2">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">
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

