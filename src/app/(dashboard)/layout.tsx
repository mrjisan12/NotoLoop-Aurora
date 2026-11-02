import React, { Suspense } from 'react';
import { AccountSidebar } from '@/components/shared/AccountSidebar';
import { MobileNav } from '@/components/shared/MobileNav';
import { DashboardHeader } from './_components/DashboardHeader';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0A081D] flex flex-col pb-16 lg:pb-0">
      {/* Top dashboard header with direct Logout */}
      <DashboardHeader />

      {/* Main Container: Sidebar + Content */}
      <div className="flex-1 flex flex-col lg:flex-row max-w-[1600px] w-full mx-auto">
        <Suspense fallback={<aside className="w-full lg:w-72 bg-white dark:bg-[#13112c]" />}>
          <AccountSidebar />
        </Suspense>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          {children}
        </main>
      </div>

      <Suspense fallback={null}>
        <MobileNav />
      </Suspense>
    </div>
  );
}
