'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { useGetActivePromoPopupQuery } from '@/store/api/endpoints';
import { resolveMediaUrl } from '@/lib/apiConfig';

const SHOW_DELAY_MS = 2000;
const AUTO_CLOSE_DURATION_MS = 10000;
const PROMO_SESSION_KEY = 'notoloop_promo_offer_seen';

export const PromoOfferPopup: React.FC = () => {
  const { data: promo } = useGetActivePromoPopupQuery();
  const [isOpen, setIsOpen] = useState(false);

  const imageSrc = resolveMediaUrl(promo?.image_url);
  const canShow = Boolean(promo && promo.is_active && imageSrc);

  // Open once per browser session after a brief delay on the landing page
  useEffect(() => {
    if (!canShow) return;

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
  }, [canShow]);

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

  if (!isOpen || !promo || !imageSrc) return null;

  const targetLink = promo.link?.trim() || '';
  const isExternalLink =
    targetLink.startsWith('http://') || targetLink.startsWith('https://');

  const imageElement = (
    <img
      src={imageSrc}
      alt={promo.title}
      className="w-full h-auto max-h-[86vh] object-contain block"
    />
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={promo.title}
      onClick={() => setIsOpen(false)}
      className="fixed inset-0 z-50 bg-[#00172E]/70 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer animate-in fade-in duration-300"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-[380px] sm:max-w-[420px] w-full rounded-2xl overflow-hidden shadow-2xl border-2 border-[#84CC16]/80 bg-[#002244] animate-in zoom-in-95 duration-300 cursor-default"
      >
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

        {targetLink ? (
          isExternalLink ? (
            <a
              href={targetLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="block cursor-pointer"
              aria-label={promo.title}
            >
              {imageElement}
            </a>
          ) : (
            <Link
              href={targetLink}
              onClick={() => setIsOpen(false)}
              className="block cursor-pointer"
              aria-label={promo.title}
            >
              {imageElement}
            </Link>
          )
        ) : (
          <div className="block">{imageElement}</div>
        )}
      </div>
    </div>
  );
};
