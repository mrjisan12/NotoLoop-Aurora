'use client';

import React from 'react';
import Link from 'next/link';
import {
  MessageSquare,
  BookOpen,
  UploadCloud,
  FolderLock,
  Settings,
  Sparkles,
  Bot,
} from 'lucide-react';

interface AiSidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  onOpenPdfModal: () => void;
}

export const AiSidebar: React.FC<AiSidebarProps> = ({
  currentTab,
  onSelectTab,
  onOpenPdfModal,
}) => {
  const menuItems = [
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'study_room', label: 'Study Room', icon: BookOpen },
    { id: 'upload_pdf', label: 'Upload PDF', icon: UploadCloud, isModalTrigger: true },
    { id: 'my_resources', label: 'My Resources', icon: FolderLock, href: '/account/my-resources' },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-16 md:w-60 h-full bg-[#0D0B21] border-r border-purple-900/40 flex flex-col justify-between p-3 shrink-0">
      <div className="space-y-6">
        {/* Logo / Header */}
        <div className="flex items-center gap-2.5 px-2 py-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-violet-400 p-0.5 flex items-center justify-center shrink-0">
            <div className="w-full h-full bg-[#0D0B21] rounded-[10px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-purple-400" />
            </div>
          </div>
          <div className="hidden md:flex flex-col">
            <span className="font-extrabold text-sm text-white flex items-center">
              Loop<span className="text-purple-400">AI</span>
            </span>
            <span className="text-[10px] text-purple-300/70">
              Study Companion
            </span>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;

            if (item.href) {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-white/5 transition-all"
                >
                  <Icon className="w-4 h-4 text-purple-400 shrink-0" />
                  <span className="hidden md:inline">{item.label}</span>
                </Link>
              );
            }

            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.isModalTrigger) {
                    onOpenPdfModal();
                  } else {
                    onSelectTab(item.id);
                  }
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-white' : 'text-purple-400'
                  }`}
                />
                <span className="hidden md:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Pro / Context Info */}
      <div className="hidden md:block p-3 rounded-2xl bg-[#141133] border border-purple-500/20 text-xs space-y-2">
        <div className="flex items-center gap-1.5 text-purple-300 font-bold">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>Active Context</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-tight">
          NSU, BRAC &amp; CAIE syllabi indexed. Upload any lecture PDF to query directly.
        </p>
      </div>
    </aside>
  );
};

