import React, { Suspense } from 'react';
import { AccountSidebar } from '@/components/shared/AccountSidebar';
import { DashboardMobileNav } from '@/components/shared/DashboardMobileNav';
import { DashboardHeader } from './_components/DashboardHeader';
import { DashboardNavProvider } from '@/context/DashboardNavContext';
import { DashboardAuthGuard } from './_components/DashboardAuthGuard';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardAuthGuard>
      <DashboardNavProvider>
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
        {/* Top dashboard header with mobile hamburger toggle and direct Logout */}
        <DashboardHeader />

        {/* Main Container: Desktop Sidebar flush to extreme left + Responsive Main Content */}
        <div className="flex-1 flex flex-col lg:flex-row w-full">
          <Suspense
            fallback={
              <aside className="hidden lg:flex lg:w-72 bg-white border-r border-slate-200 shrink-0" />
            }
          >
            <AccountSidebar />
          </Suspense>

          <main className="flex-1 p-3.5 sm:p-6 lg:p-8 xl:p-10 pb-24 lg:pb-10 overflow-x-hidden min-w-0 transition-all duration-300">
            <div className="max-w-[1400px] 2xl:max-w-[1600px] mx-auto space-y-6 transition-all duration-300">
              {children}
            </div>
          </main>
        </div>

        {/* Bottom Workspace Mobile Navigation (Visible on < lg screens) */}
        <Suspense fallback={null}>
          <DashboardMobileNav />
        </Suspense>
      </div>
      </DashboardNavProvider>
    </DashboardAuthGuard>
  );
}
