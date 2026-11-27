'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  MessageSquare,
  BookOpen,
  UploadCloud,
  FolderLock,
  Settings,
  Sparkles,
  Bot,
  Zap,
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
    { id: 'chat', label: 'Chat & Q&A', icon: MessageSquare },
    { id: 'study_room', label: 'Study Room', icon: BookOpen },
    { id: 'upload_pdf', label: 'Upload PDF', icon: UploadCloud, isModalTrigger: true },
    { id: 'my_resources', label: 'My Saved Notes', icon: FolderLock, href: '/account/my-resources' },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-14 sm:w-16 md:w-64 h-full bg-[#001D38] border-r border-[#003366] flex flex-col justify-between p-2 sm:p-3 shrink-0 z-10 transition-colors">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="flex items-center justify-center md:justify-start gap-3 px-1 md:px-2 py-2">
          <div className="relative w-9 h-9 md:w-10 md:h-10 rounded-full overflow-hidden shrink-0 shadow-md ring-2 ring-[#84CC16]/40">
            <Image
              src="/images/noto-ai-tutor.png"
              alt="NotoAITutor Logo"
              width={40}
              height={40}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden md:flex flex-col">
            <span className="font-extrabold text-sm text-white flex items-center gap-1">
              Noto<span className="text-[#8BD81B]">AI</span>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-md bg-[#84CC16]/20 text-[#8BD81B] border border-[#84CC16]/30">
                PRO
              </span>
            </span>
            <span className="text-[10px] text-slate-400 font-medium">
              Academic AI Companion
            </span>
          </div>
        </div>

        {/* Quick Upload CTA (Desktop) */}
        <div className="hidden md:block px-1">
          <button
            onClick={onOpenPdfModal}
            className="w-full flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r from-[#003366] to-[#002B52] border border-[#009CD4]/40 hover:border-[#8BD81B] text-left transition-all duration-200 group shadow-lg cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#009CD4]/20 text-[#009CD4] flex items-center justify-center group-hover:scale-105 transition-transform">
                <UploadCloud className="w-4 h-4 text-[#8BD81B]" />
              </div>
              <div>
                <p className="text-xs font-bold text-white group-hover:text-[#8BD81B] transition-colors">
                  Upload Notes PDF
                </p>
                <p className="text-[10px] text-slate-400">
                  Vectorize &amp; study
                </p>
              </div>
            </div>
            <Sparkles className="w-3.5 h-3.5 text-[#8BD81B] opacity-75 group-hover:opacity-100" />
          </button>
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
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-all"
                >
                  <Icon className="w-4 h-4 text-[#009CD4] shrink-0" />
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
                    ? 'bg-[#003366] text-white shadow-md border-l-2 border-[#8BD81B] text-slate-100'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-[#8BD81B]' : 'text-slate-400'
                  }`}
                />
                <span className="hidden md:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom User / University Context Card */}
      <div className="hidden md:block p-3 rounded-2xl bg-[#00172E] border border-[#003366] text-xs space-y-1">
        <div className="flex items-center justify-between text-[11px] font-bold text-slate-300">
          <span className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[#8BD81B]" />
            Semester Pack
          </span>
          <span className="text-[#8BD81B] font-mono">Active</span>
        </div>
        <p className="text-[10px] text-slate-400">
          Unlimited queries on NSU, BRAC &amp; IUB syllabi.
        </p>
      </div>
    </aside>
  );
};
