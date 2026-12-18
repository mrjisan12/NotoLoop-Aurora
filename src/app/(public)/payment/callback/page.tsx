import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { PaymentCallbackClient } from './_components/PaymentCallbackClient';

export const metadata: Metadata = {
  title: 'Payment Verification | NotoLoop',
  description: 'Verifying your EPS payment and unlocking your study resource.',
};

export default function PaymentCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-md mx-auto px-4 py-20 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-[#0B1B3D] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <PaymentCallbackClient />
    </Suspense>
  );
}
