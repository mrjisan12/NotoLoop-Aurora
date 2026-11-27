'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Upload, Sparkles, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export const HeroBannerActionButtons: React.FC = () => {
  const router = useRouter();
  const { user, isLoggedIn } = useAuth();

  const handleUploadNotes = () => {
    if (isLoggedIn && user) {
      router.push('/account/my-resources?action=upload');
    } else {
      router.push('/signup?redirect=' + encodeURIComponent('/account/my-resources?action=upload'));
    }
  };

  const handleCreateNotes = () => {
    if (isLoggedIn && user) {
      router.push('/noto-ai-tutor');
    } else {
      router.push('/signup?redirect=' + encodeURIComponent('/noto-ai-tutor'));
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 pt-2 pb-1">
      {/* 1. Upload Notes Clickable Box / Button */}
      <button
        type="button"
        onClick={handleUploadNotes}
        className="group relative inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-[#001D38]/90 hover:bg-[#00264A] border border-[#84CC16]/60 hover:border-[#8BD81B] backdrop-blur-md text-white shadow-lg shadow-black/25 hover:shadow-[#84CC16]/25 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        title="Upload your notes to sell on the marketplace"
      >
        <div className="w-7 h-7 rounded-xl bg-[#84CC16]/20 border border-[#84CC16]/40 flex items-center justify-center text-[#8BD81B] group-hover:bg-[#84CC16] group-hover:text-[#0B1B3D] transition-colors shrink-0">
          <Upload className="w-3.5 h-3.5" />
        </div>
        <div className="text-left flex items-center gap-2">
          <div>
            <div className="flex items-center gap-1.5 leading-tight">
              <span className="font-extrabold text-xs sm:text-sm text-white group-hover:text-[#8BD81B] transition-colors">
                Upload Notes
              </span>
            </div>
            <p className="text-[10px] text-slate-300 font-normal leading-tight hidden xs:block mt-0.5">
              Share PDF &amp; earn
            </p>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#8BD81B] group-hover:translate-x-0.5 transition-all shrink-0 ml-1" />
        </div>
      </button>

      {/* 2. Create Notes Clickable Box / Button */}
      {/* <button
        type="button"
        onClick={handleCreateNotes}
        className="group relative inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-[#001D38]/90 hover:bg-[#00264A] border border-[#009CD4]/60 hover:border-[#38BDF8] backdrop-blur-md text-white shadow-lg shadow-black/25 hover:shadow-[#009CD4]/25 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        title="Create or generate notes with NotoAITutor"
      >
        <div className="w-7 h-7 rounded-xl bg-[#009CD4]/20 border border-[#009CD4]/40 flex items-center justify-center text-[#38BDF8] group-hover:bg-[#009CD4] group-hover:text-white transition-colors shrink-0">
          <Sparkles className="w-3.5 h-3.5" />
        </div>
        <div className="text-left flex items-center gap-2">
          <div>
            <div className="flex items-center gap-1.5 leading-tight">
              <span className="font-extrabold text-xs sm:text-sm text-white group-hover:text-[#38BDF8] transition-colors">
                Create Notes
              </span>
            </div>
            <p className="text-[10px] text-slate-300 font-normal leading-tight hidden xs:block mt-0.5">
              Draft with NotoAI
            </p>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#38BDF8] group-hover:translate-x-0.5 transition-all shrink-0 ml-1" />
        </div>
      </button> */}
    </div>
  );
};

