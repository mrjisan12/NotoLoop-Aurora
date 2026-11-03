'use client';

import React, { useState } from 'react';
import { Store, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Wallet } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';

interface OpenStoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const OpenStoreModal: React.FC<OpenStoreModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { user, openStore } = useAuth();
  const [storeName, setStoreName] = useState(
    user?.name ? `${user.name.split(' ')[0]}'s Study Hub` : 'My Study Hub'
  );
  const [bio, setBio] = useState(
    `Handwritten lecture summaries, exam review sheets, and formula banks from ${user?.university || 'University'}.`
  );
  const [payoutMethod, setPayoutMethod] = useState<'bKash' | 'Nagad'>('bKash');
  const [payoutWallet, setPayoutWallet] = useState('01712345678');
  const [isLoading, setIsLoading] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeName.trim() || !payoutWallet.trim()) return;

    setIsLoading(true);
    setTimeout(() => {
      openStore({
        storeName: storeName.trim(),
        bio: bio.trim(),
        payoutMethod,
        payoutWallet: payoutWallet.trim(),
      });
      setIsLoading(false);
      setShowCelebration(true);

      setTimeout(() => {
        setShowCelebration(false);
        onClose();
        if (onSuccess) onSuccess();
      }, 1600);
    }, 600);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={showCelebration ? undefined : 'Launch Your Creator Store'}
      description={
        showCelebration
          ? undefined
          : 'Monetize your handwritten notes, course slides, and exam prep cheatsheets across universities in Bangladesh.'
      }
      maxWidth="lg"
    >
      {showCelebration ? (
        <div className="py-8 text-center space-y-4 animate-in zoom-in-95 duration-200">
          <div className="w-16 h-16 rounded-full bg-lime-100 border-2 border-[#84CC16] text-[#65A30D] flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
            <CheckCircle2 className="w-10 h-10 text-[#84CC16]" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-2xl font-black text-[#003366] tracking-tight">
              🎉 Congratulations!
            </h3>
            <p className="text-sm font-bold text-[#84CC16]">
              Your student store &quot;{storeName}&quot; is now live!
            </p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              You are now an Active Notoloop Seller. Switching your workspace to Seller Mode...
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          {/* Field 1: Store Name */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#003366]">
              Store Name <span className="text-rose-500">*</span>
            </label>
            <div className="relative flex items-center">
              <Store className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                required
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                placeholder="e.g. Tanvir's CS Notes"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#84CC16] focus:border-transparent transition-all"
              />
            </div>
            <p className="text-[11px] text-slate-400">
              This will be publicly displayed on your note cards and storefront.
            </p>
          </div>

          {/* Field 2: Short Bio / Description */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#003366]">
              Store Bio &amp; Specialty
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell buyers what subjects, courses, or semesters you specialize in..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#84CC16] focus:border-transparent transition-all"
            />
          </div>

          {/* Field 3: Instant Payout Method */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#003366]">
              Instant Payout Wallet (bKash / Nagad) <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPayoutMethod('bKash')}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  payoutMethod === 'bKash'
                    ? 'border-[#D12053] bg-pink-50/50 text-[#D12053] ring-1 ring-[#D12053]'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#D12053]" />
                <span>bKash Personal</span>
              </button>

              <button
                type="button"
                onClick={() => setPayoutMethod('Nagad')}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  payoutMethod === 'Nagad'
                    ? 'border-[#F7931E] bg-amber-50/50 text-[#F7931E] ring-1 ring-[#F7931E]'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#F7931E]" />
                <span>Nagad Personal</span>
              </button>
            </div>

            <div className="relative flex items-center mt-2">
              <Wallet className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="tel"
                required
                value={payoutWallet}
                onChange={(e) => setPayoutWallet(e.target.value)}
                placeholder="017XXXXXXXX"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#84CC16] focus:border-transparent transition-all"
              />
            </div>
            <p className="text-[11px] text-slate-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#84CC16]" />
              <span>Earnings are transferred instantly within 24 hours of note sale.</span>
            </p>
          </div>

          {/* Value Prop Banner */}
          <div className="p-3 rounded-xl bg-lime-50 border border-lime-200 text-xs text-lime-900 space-y-1">
            <span className="font-bold flex items-center gap-1 text-[#003366]">
              <Sparkles className="w-3.5 h-3.5 text-[#84CC16]" />
              <span>Zero upfront fee • Keep 85% of your note sales</span>
            </span>
            <p className="text-[11px] text-slate-600">
              Notoloop handles secure PDF watermarking, bKash payments, and student downloads.
            </p>
          </div>

          {/* Action Button */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold border border-[#84CC16]/60 shadow-md transition-all flex items-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>🚀 Open Store Now</span>
                  <ArrowRight className="w-4 h-4 text-[#84CC16]" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
};

