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
import { ProfileIncompleteModal } from '@/components/shared/ProfileIncompleteModal';
import { getProfileCompletion } from '@/lib/profileCompletion';
import { useAuth } from '@/context/AuthContext';
import { useInitEpsPaymentMutation } from '@/store/api/endpoints';

interface NotePurchaseCardProps {
  resource: ResourceItem;
  isPurchased?: boolean;
}

export const NotePurchaseCard: React.FC<NotePurchaseCardProps> = ({
  resource,
  isPurchased = false,
}) => {
  const router = useRouter();
  const { isLoggedIn, user } = useAuth();
  const [initEpsPayment] = useInitEpsPaymentMutation();
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [profileGateOpen, setProfileGateOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const handleOpenCheckout = () => {
    if (!isLoggedIn) {
      router.push(`/login?redirect=${encodeURIComponent(`/resources/${resource.slug}`)}`);
      return;
    }
    if (!getProfileCompletion(user).isComplete) {
      setProfileGateOpen(true);
      return;
    }
    setPaymentError(null);
    setPurchaseSuccess(false);
    setBuyModalOpen(true);
  };

  const handleAddToCart = () => {
    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 3000);
  };

  const handleCompletePurchase = async () => {
    setPaymentError(null);
    setIsProcessing(true);
    try {
      const res = await initEpsPayment({ resource_slug: resource.slug }).unwrap();
      if (res.data.is_free_unlock || !res.data.redirect_url) {
        setPurchaseSuccess(true);
        setTimeout(() => {
          setBuyModalOpen(false);
          router.push('/account/my-purchases');
        }, 1200);
        return;
      }
      window.location.href = res.data.redirect_url;
    } catch (err) {
      const apiErr = err as { data?: { message?: string; detail?: string } };
      setPaymentError(
        apiErr?.data?.message ||
          apiErr?.data?.detail ||
          'Unable to start EPS payment. Please try again.'
      );
      setIsProcessing(false);
    }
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
          {isPurchased ? (
            <div className="pt-1">
              <Button
                variant="primary"
                fullWidth
                size="lg"
                onClick={() => router.push('/account/my-purchases')}
                className="gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-[#8BD81B]" />
                <span>Already Purchased · Open in Library</span>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <Button
                variant="primary"
                size="lg"
                onClick={handleOpenCheckout}
                className="gap-2"
              >
                <Zap className="w-4 h-4 fill-current text-[#8BD81B]" />
                <span>{resource.price <= 0 ? 'Unlock Free' : 'Buy Now'}</span>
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
          )}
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

        {/* NotoAITutor excluded per Section 6 */}
      </div>

      {/* EPS Gateway Checkout Modal */}
      <Modal
        isOpen={buyModalOpen}
        onClose={() => !isProcessing && setBuyModalOpen(false)}
        title="Complete Purchase via EPS"
        description="Secured checkout powered by Easy Payment System (bKash, Nagad, Cards & Net Banking)"
      >
        {purchaseSuccess ? (
          <div className="py-6 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center animate-bounce">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            <h4 className="text-lg font-bold text-slate-900">
              Note Unlocked!
            </h4>
            <p className="text-xs text-slate-500">
              {resource.title} is now in your library. Redirecting to My Purchases...
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Order summary */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">
                  {resource.title}
                </p>
                <p className="text-[11px] text-slate-500">
                  Seller: {resource.seller.storeName}
                </p>
              </div>
              <span className="text-lg font-black text-[#003366] shrink-0">
                ৳{resource.price}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-slate-700 space-y-1">
              <div className="flex items-center gap-2 font-bold text-[#003366]">
                <CreditCard className="w-4 h-4 text-[#84CC16]" />
                <span>EPS Payment Gateway</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                You will be redirected to EPS to complete payment securely via bKash, Nagad, Rocket, OKWallet, or Visa/Mastercard.
              </p>
            </div>

            {paymentError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                {paymentError}
              </div>
            )}

            <Button
              variant="primary"
              fullWidth
              size="lg"
              isLoading={isProcessing}
              onClick={handleCompletePurchase}
            >
              {resource.price <= 0
                ? 'Unlock Free PDF'
                : `Pay ৳${resource.price} with EPS`}
            </Button>
          </div>
        )}
      </Modal>
      <ProfileIncompleteModal
        open={profileGateOpen}
        onClose={() => setProfileGateOpen(false)}
        actionLabel="buy or unlock study notes"
      />
    </>
  );
};
