'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X } from 'lucide-react';

const SHOW_DELAY_MS = 2000;
const AUTO_CLOSE_DURATION_MS = 10000;
const PROMO_SESSION_KEY = 'notoloop_promo_offer_seen';

export const PromoOfferPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Open once per browser session after a brief delay on the landing page
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(PROMO_SESSION_KEY) === '1') {
        return;
      }
    } catch {
      // Ignore storage access restrictions
    }

    const showTimer = setTimeout(() => {
      try {
        window.sessionStorage.setItem(PROMO_SESSION_KEY, '1');
      } catch {
        // Ignore storage access restrictions
      }
      setIsOpen(true);
    }, SHOW_DELAY_MS);

    return () => clearTimeout(showTimer);
  }, []);

  // Auto-close after 10 seconds and allow Escape key to dismiss
  useEffect(() => {
    if (!isOpen) return;

    const hideTimer = setTimeout(() => {
      setIsOpen(false);
    }, AUTO_CLOSE_DURATION_MS);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(hideTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Free Registration Promotional Offer"
      onClick={() => setIsOpen(false)}
      className="fixed inset-0 z-50 bg-[#00172E]/70 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer animate-in fade-in duration-300"
    >
      <div className="relative max-w-[380px] sm:max-w-[420px] w-full rounded-2xl overflow-hidden shadow-2xl border-2 border-[#84CC16]/80 bg-[#002244] animate-in zoom-in-95 duration-300">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(false);
          }}
          aria-label="Close promotional popup"
          className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <Link
          href="/signup"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(false);
          }}
          className="block cursor-pointer"
          aria-label="Register now with code NOTOFREE"
        >
          <Image
            src="/images/free-registration-offer.jpeg"
            alt="Free Registration Limited Time Offer — Use Referral Code NOTOFREE"
            width={824}
            height={1024}
            priority
            className="w-full h-auto max-h-[86vh] object-contain block"
          />
        </Link>
      </div>
    </div>
  );
};
