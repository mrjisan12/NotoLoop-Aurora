'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Star,
  ShoppingCart,
  Zap,
  CheckCircle2,
  FileText,
  Globe,
  Sparkles,
  Store,
  Share2,
  Check,
  CreditCard,
} from 'lucide-react';
import { ResourceItem } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

interface NotePurchaseCardProps {
  resource: ResourceItem;
}

export const NotePurchaseCard: React.FC<NotePurchaseCardProps> = ({ resource }) => {
  const router = useRouter();
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<'bKash' | 'Nagad' | 'Card'>('bKash');
  const [isProcessing, setIsProcessing] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  const handleAddToCart = () => {
    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 3000);
  };

  const handleCompletePurchase = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setPurchaseSuccess(true);
      setTimeout(() => {
        setBuyModalOpen(false);
        router.push('/account/my-purchases');
      }, 1500);
    }, 1200);
  };

  return (
    <>
      <div className="flex flex-col rounded-3xl bg-white dark:bg-[#13112c] border border-slate-200/90 dark:border-purple-900/30 p-6 sm:p-7 shadow-lg space-y-6">
        {/* Header & Badges */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
              {resource.university} • {resource.courseCode}
              {resource.semester && ` • ${resource.semester}`}
            </span>

            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: resource.title,
                    url: window.location.href,
                  });
                }
              }}
              className="p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Share"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {resource.title}
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            {resource.description}
          </p>

          {/* Rating Row */}
          <div className="flex items-center gap-3 pt-1">
            <div className="flex items-center gap-1 text-sm font-bold text-slate-800 dark:text-slate-200">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{resource.rating}</span>
            </div>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {resource.reviewCount} reviews
            </span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="text-xs font-medium text-purple-600 dark:text-purple-400">
              {resource.salesCount} students purchased
            </span>
          </div>
        </div>

        {/* Pricing & CTA Section */}
        <div className="p-4 sm:p-5 rounded-2xl bg-purple-50/50 dark:bg-[#181538] border border-purple-100 dark:border-purple-500/20 space-y-4">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black text-purple-600 dark:text-purple-400">
                ৳{resource.price}
              </span>
              {resource.originalPrice && (
                <span className="text-sm text-slate-400 line-through">
                  ৳{resource.originalPrice}
                </span>
              )}
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">
              Instant Download
            </span>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <Button
              variant="primary"
              size="lg"
              onClick={() => setBuyModalOpen(true)}
              className="gap-2"
            >
              <Zap className="w-4 h-4 fill-current" />
              <span>Buy Now</span>
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={handleAddToCart}
              className="gap-2"
            >
              {isAddedToCart ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-600">Added to Cart!</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to Cart</span>
                </>
              )}
            </Button>
          </div>
        </div>

        {/* What's Included Checklist */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
            What&apos;s Included
          </h4>
          <ul className="space-y-2">
            {resource.whatsIncluded.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
              >
                <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Metadata Details Row */}
        <div className="grid grid-cols-3 gap-2.5 py-3 border-y border-slate-100 dark:border-slate-800 text-center">
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/40">
            <span className="block text-[10px] text-slate-400 font-medium">Pages</span>
            <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-white">
              {resource.pageCount} Pages
            </span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/40">
            <span className="block text-[10px] text-slate-400 font-medium">Format</span>
            <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-white">
              {resource.format}
            </span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/40">
            <span className="block text-[10px] text-slate-400 font-medium">Language</span>
            <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-white">
              {resource.language}
            </span>
          </div>
        </div>

        {/* Creator Mini Profile Card */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#181538] border border-slate-200/90 dark:border-purple-500/20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-purple-500/40 shrink-0">
              <Image
                src={resource.seller.avatarUrl}
                alt={resource.seller.storeName}
                width={44}
                height={44}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-slate-400">Uploaded by</span>
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {resource.seller.storeName}
                </span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span className="font-semibold">{resource.seller.rating} seller rating</span>
              </div>
            </div>
          </div>

          <Link
            href={`/stores/${resource.seller.username}`}
            className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-100 text-purple-700 dark:text-purple-300 text-xs font-bold border border-purple-200 dark:border-purple-800 transition-colors"
          >
            View Store
          </Link>
        </div>

        {/* Ask AI CTA Button */}
        <Link
          href={`/ai-chat?resource=${encodeURIComponent(resource.courseCode)}`}
          className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-purple-950 to-indigo-950 hover:from-purple-900 hover:to-indigo-900 border border-purple-500/40 text-purple-200 hover:text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md"
        >
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span>Ask AI about this resource</span>
        </Link>
      </div>

      {/* Instant Checkout Modal */}
      <Modal
        isOpen={buyModalOpen}
        onClose={() => setBuyModalOpen(false)}
        title="Complete Instant Purchase"
        description="Immediate PDF unlock to your student account"
      >
        {purchaseSuccess ? (
          <div className="py-6 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center animate-bounce">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">
              Payment Successful!
            </h4>
            <p className="text-xs text-slate-500">
              {resource.title} is now in your account. Redirecting to your library...
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Order summary */}
            <div className="p-3.5 rounded-xl bg-purple-50 dark:bg-[#181538] border border-purple-200 dark:border-purple-500/30 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {resource.title}
                </p>
                <p className="text-[11px] text-slate-500">
                  Seller: {resource.seller.storeName}
                </p>
              </div>
              <span className="text-lg font-extrabold text-purple-600 dark:text-purple-400">
                ৳{resource.price}
              </span>
            </div>

            {/* Payment method selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Select Bangladeshi Payment Method
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {(['bKash', 'Nagad', 'Card'] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setSelectedPayment(method)}
                    className={`py-3 px-2 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all ${
                      selectedPayment === method
                        ? 'border-purple-600 bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 ring-1 ring-purple-600'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-purple-500" />
                    <span>{method}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Phone / Card field */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                {selectedPayment === 'Card' ? 'Card Number' : `${selectedPayment} Mobile Account Number`}
              </label>
              <input
                type="text"
                defaultValue={selectedPayment === 'Card' ? '4111 •••• •••• 9210' : '017••••••89'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D0B21] text-xs font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>

            {/* Submit */}
            <Button
              variant="primary"
              fullWidth
              size="lg"
              isLoading={isProcessing}
              onClick={handleCompletePurchase}
            >
              Pay ৳{resource.price} & Unlock PDF
            </Button>
          </div>
        )}
      </Modal>
    </>
  );
};

