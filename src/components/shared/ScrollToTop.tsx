'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Ensures client-side route transitions always start at the top of the page
 * (preserving in-page hash navigation when a URL fragment is present).
 */
export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.location.hash) {
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const frameId = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [pathname]);

  return null;
}
