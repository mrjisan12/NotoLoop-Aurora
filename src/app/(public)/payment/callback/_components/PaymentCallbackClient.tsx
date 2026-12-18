'use client';

import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, XCircle, Loader2, ArrowRight, BookOpen } from 'lucide-react';
import { useVerifyEpsPaymentQuery } from '@/store/api/endpoints';
import { useAuth } from '@/context/AuthContext';

export const PaymentCallbackClient: React.FC = () => {
  const searchParams = useSearchParams();
  const { isLoggedIn } = useAuth();
  const merchantTransactionId =
    searchParams.get('merchantTransactionId') ||
    searchParams.get('MerchantTransactionId') ||
    '';
  const callbackStatus = searchParams.get('status') || undefined;
  const slug = searchParams.get('slug') || '';

  const { data, isLoading, isError } = useVerifyEpsPaymentQuery(
    {
      merchant_transaction_id: merchantTransactionId,
      callback_status: callbackStatus,
    },
    { skip: !isLoggedIn || !merchantTransactionId }
  );

  if (!merchantTransactionId) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center shadow-sm space-y-4">
          <XCircle className="w-12 h-12 text-rose-500 mx-auto" />
          <h1 className="text-xl font-black text-[#003366]">Invalid Payment Callback</h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Missing transaction reference. Please return to the marketplace and try again.
          </p>
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#003366] text-white text-xs font-bold"
          >
            Browse Resources
          </Link>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    const returnUrl = `/payment/callback?merchantTransactionId=${encodeURIComponent(
      merchantTransactionId
    )}&status=${encodeURIComponent(callbackStatus || '')}&slug=${encodeURIComponent(slug)}`;
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center shadow-sm space-y-4">
          <Loader2 className="w-10 h-10 text-[#003366] mx-auto animate-spin" />
          <h1 className="text-xl font-black text-[#003366]">Sign in to Verify Payment</h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Please sign in to finalize your payment verification and unlock your PDF.
          </p>
          <Link
            href={`/login?redirect=${encodeURIComponent(returnUrl)}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#003366] text-white text-xs font-bold"
          >
            Sign In to Continue
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center shadow-sm space-y-4">
          <Loader2 className="w-12 h-12 text-[#84CC16] mx-auto animate-spin" />
          <h1 className="text-xl font-black text-[#003366]">Verifying Payment...</h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Confirming transaction <code className="font-mono">{merchantTransactionId}</code> with EPS.
          </p>
        </div>
      </div>
    );
  }

  if (isError || !data || !data.unlocked) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center shadow-sm space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 mx-auto flex items-center justify-center">
            <XCircle className="w-8 h-8" />
          </div>
          <h1 className="text-xl font-black text-[#003366]">
            {data?.status === 'cancelled' ? 'Payment Cancelled' : 'Payment Not Completed'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            {data?.error_message ||
              'Your payment could not be verified. No funds were captured or the session was cancelled.'}
          </p>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-500">Transaction Ref:</span>
              <span className="font-mono font-bold text-slate-800">{merchantTransactionId}</span>
            </div>
            {data?.status && (
              <div className="flex justify-between">
                <span className="text-slate-500">Status:</span>
                <span className="font-bold uppercase text-rose-600">{data.status}</span>
              </div>
            )}
          </div>
          <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
            <Link
              href={slug ? `/resources/${slug}` : '/resources'}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#003366] text-white text-xs font-bold hover:bg-[#0B1B3D]"
            >
              Try Again
            </Link>
            <Link
              href="/account/transactions"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50"
            >
              View Transactions
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-16">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center shadow-sm space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-[#003366]">Payment Successful!</h1>
          <p className="text-xs sm:text-sm text-slate-500">
            <strong>{data.resource_title}</strong> has been unlocked in your library.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs space-y-2">
          <div className="flex justify-between gap-2">
            <span className="text-slate-500">Transaction ID</span>
            <span className="font-mono font-bold text-slate-900">{data.merchant_transaction_id}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-500">Order ID</span>
            <span className="font-mono font-semibold text-slate-700">{data.customer_order_id}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-500">Amount Paid</span>
            <span className="font-black text-[#003366]">৳{data.amount} {data.currency}</span>
          </div>
          {data.financial_entity && (
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Payment Method</span>
              <span className="font-bold text-slate-800">{data.financial_entity}</span>
            </div>
          )}
          {data.eps_transaction_date && (
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Date</span>
              <span className="font-medium text-slate-700">{data.eps_transaction_date}</span>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link
            href="/account/my-purchases"
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#003366] hover:bg-[#0B1B3D] text-white text-xs font-bold border-2 border-[#84CC16] shadow-sm transition-all"
          >
            <BookOpen className="w-4 h-4 text-[#84CC16]" />
            <span>Open My Purchases</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href={`/resources/${data.resource_slug}`}
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-all"
          >
            Back to Note
          </Link>
        </div>
      </div>
    </div>
  );
};
