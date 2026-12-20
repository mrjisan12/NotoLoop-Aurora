'use client';

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export const DashboardAuthGuard: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isLoggedIn, isHydrated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isHydrated && !isLoggedIn) {
      const target = pathname ? `?redirect=${encodeURIComponent(pathname)}` : '';
      router.replace(`/login${target}`);
    }
  }, [isHydrated, isLoggedIn, pathname, router]);

  if (!isHydrated || !isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <Loader2 className="w-7 h-7 animate-spin text-[#003366]" />
          <p className="text-xs font-bold text-slate-500">
            {!isHydrated
              ? 'Loading your workspace...'
              : 'Session expired. Redirecting to Sign In...'}
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
