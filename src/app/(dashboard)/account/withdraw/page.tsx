import React from 'react';
import { Metadata } from 'next';
import { WithdrawPortal } from './_components/WithdrawPortal';

export const metadata: Metadata = {
  title: 'Withdraw Earnings | NotoLoop',
  description:
    'Check your virtual earnings, request withdrawals (minimum ৳100), and track Pending, Approved, and Sent payouts.',
};

export default function WithdrawPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#0B1B3D] tracking-tight">
          Withdraw Earnings
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Request payouts from your note sales to your configured bKash, Nagad, or Bank Account (minimum ৳100).
        </p>
      </div>

      <WithdrawPortal />
    </div>
  );
}
