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
  Bot,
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
      <div className="flex flex-col rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-lg space-y-6">
        {/* Header & Badges */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-[#84CC16] border border-emerald-200">
              {resource.university} • {resource.courseCode}
              {resource.semester && ` • ${resource.semester}`}
            </span>

            <button
              onClick={() => {
                if (typeof navigator !== 'undefined' && navigator.share) {
                  navigator.share({
                    title: resource.title,
                    url: window.location.href,
                  });
                }
              }}
              className="p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              title="Share"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-[#003366] tracking-tight">
            {resource.title}
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {resource.description}
          </p>

          {/* Rating Row */}
          <div className="flex items-center gap-3 pt-1">
            <div className="flex items-center gap-1 text-sm font-bold text-slate-800">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{resource.rating}</span>
            </div>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500">
              {resource.reviewCount} reviews
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs font-bold text-[#84CC16]">
              {resource.salesCount} students purchased
            </span>
          </div>
        </div>

        {/* Pricing & CTA Section */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black text-[#003366]">
                ৳{resource.price}
              </span>
              {resource.originalPrice && (
                <span className="text-sm text-slate-400 line-through">
                  ৳{resource.originalPrice}
                </span>
              )}
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
              Instant PDF Download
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
              <Zap className="w-4 h-4 fill-current text-[#8BD81B]" />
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
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
            What&apos;s Included
          </h4>
          <ul className="space-y-2">
            {resource.whatsIncluded.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600"
              >
                <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Metadata Details Row */}
        <div className="grid grid-cols-3 gap-2.5 py-3 border-y border-slate-100 text-center">
          <div className="p-2.5 rounded-xl bg-slate-50">
            <span className="block text-[10px] text-slate-400 font-medium">Pages</span>
            <span className="text-xs sm:text-sm font-bold text-slate-800">
              {resource.pageCount} Pages
            </span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50">
            <span className="block text-[10px] text-slate-400 font-medium">Format</span>
            <span className="text-xs sm:text-sm font-bold text-slate-800">
              {resource.format}
            </span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50">
            <span className="block text-[10px] text-slate-400 font-medium">Language</span>
            <span className="text-xs sm:text-sm font-bold text-slate-800">
              {resource.language}
            </span>
          </div>
        </div>

        {/* Creator Mini Profile Card */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#84CC16] shrink-0">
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
                <span className="text-xs text-slate-500">Uploaded by</span>
                <span className="text-xs font-bold text-slate-900">
                  {resource.seller.storeName}
                </span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-slate-500">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span className="font-semibold">{resource.seller.rating} seller rating</span>
              </div>
            </div>
          </div>

          <Link
            href={`/stores/${resource.seller.username}`}
            className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-[#003366] text-xs font-bold border border-slate-200 transition-colors"
          >
            View Store
          </Link>
        </div>

        {/* Ask NotoAITutor CTA Button */}
        <Link
          href={`/ai-chat?resource=${encodeURIComponent(resource.courseCode)}`}
          className="w-full py-3 px-4 rounded-2xl bg-[#003366] hover:bg-[#002244] border border-slate-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md group"
        >
          <Bot className="w-4 h-4 text-[#8BD81B]" />
          <span>Ask NotoAITutor about this resource</span>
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
            <h4 className="text-lg font-bold text-slate-900">
              Payment Successful!
            </h4>
            <p className="text-xs text-slate-500">
              {resource.title} is now in your account. Redirecting to your library...
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Order summary */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-900">
                  {resource.title}
                </p>
                <p className="text-[11px] text-slate-500">
                  Seller: {resource.seller.storeName}
                </p>
              </div>
              <span className="text-lg font-black text-[#003366]">
                ৳{resource.price}
              </span>
            </div>

            {/* Payment method selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Select Bangladeshi Payment Method
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {(['bKash', 'Nagad', 'Card'] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setSelectedPayment(method)}
                    className={`py-3 px-2 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                      selectedPayment === method
                        ? 'border-[#003366] bg-[#003366] text-white ring-2 ring-[#8BD81B]'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <CreditCard className={`w-4 h-4 ${selectedPayment === method ? 'text-[#8BD81B]' : 'text-slate-400'}`} />
                    <span>{method}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Phone / Card field */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-600">
                {selectedPayment === 'Card' ? 'Card Number' : `${selectedPayment} Mobile Account Number`}
              </label>
              <input
                type="text"
                defaultValue={selectedPayment === 'Card' ? '4111 •••• •••• 9210' : '017••••••89'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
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
              Pay ৳{resource.price} &amp; Unlock PDF
            </Button>
          </div>
        )}
      </Modal>
    </>
  );
};
