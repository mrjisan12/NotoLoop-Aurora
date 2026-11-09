'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

interface DashboardNavContextType {
  isMobileSidebarOpen: boolean;
  openMobileSidebar: () => void;
  closeMobileSidebar: () => void;
  toggleMobileSidebar: () => void;
  isDesktopSidebarCollapsed: boolean;
  setIsDesktopSidebarCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  toggleDesktopSidebar: () => void;
  expandDesktopSidebar: () => void;
  collapseDesktopSidebar: () => void;
}

const DashboardNavContext = createContext<DashboardNavContextType | undefined>(undefined);

export const DashboardNavProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isDesktopSidebarCollapsed, setIsDesktopSidebarCollapsed] = useState(false);
  const pathname = usePathname();

  // Load saved sidebar preference
  useEffect(() => {
    try {
      const saved = localStorage.getItem('notoloop_sidebar_collapsed');
      if (saved !== null) {
        setIsDesktopSidebarCollapsed(saved === 'true');
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleDesktopSidebar = () => {
    setIsDesktopSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('notoloop_sidebar_collapsed', String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const expandDesktopSidebar = () => {
    setIsDesktopSidebarCollapsed(false);
    try {
      localStorage.setItem('notoloop_sidebar_collapsed', 'false');
    } catch {
      // ignore
    }
  };

  const collapseDesktopSidebar = () => {
    setIsDesktopSidebarCollapsed(true);
    try {
      localStorage.setItem('notoloop_sidebar_collapsed', 'true');
    } catch {
      // ignore
    }
  };

  // Close mobile sidebar automatically whenever the route / pathname changes
  useEffect(() => {
    setIsMobileSidebarOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isMobileSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileSidebarOpen]);

  const openMobileSidebar = () => setIsMobileSidebarOpen(true);
  const closeMobileSidebar = () => setIsMobileSidebarOpen(false);
  const toggleMobileSidebar = () => setIsMobileSidebarOpen((prev) => !prev);

  return (
    <DashboardNavContext.Provider
      value={{
        isMobileSidebarOpen,
        openMobileSidebar,
        closeMobileSidebar,
        toggleMobileSidebar,
        isDesktopSidebarCollapsed,
        setIsDesktopSidebarCollapsed,
        toggleDesktopSidebar,
        expandDesktopSidebar,
        collapseDesktopSidebar,
      }}
    >
      {children}
    </DashboardNavContext.Provider>
  );
};

export const useDashboardNav = () => {
  const context = useContext(DashboardNavContext);
  if (!context) {
    throw new Error('useDashboardNav must be used within a DashboardNavProvider');
  }
  return context;
};

