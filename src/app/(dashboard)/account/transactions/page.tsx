import React from 'react';
import { Metadata } from 'next';
import { TransactionsTable } from './_components/TransactionsTable';

export const metadata: Metadata = {
  title: 'My Transactions | NotoLoop',
  description: 'View full transaction history for sales earnings and notes purchased.',
};

export default function TransactionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Transaction History
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Detailed ledger of student store earnings, buyer payouts, and study material purchases
        </p>
      </div>

      <TransactionsTable />
    </div>
  );
}

