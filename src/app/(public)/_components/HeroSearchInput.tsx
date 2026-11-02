'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Sparkles } from 'lucide-react';

export const HeroSearchInput: React.FC = () => {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const popularTags = [
    { label: 'NSU', query: 'NSU' },
    { label: 'BRAC', query: 'BRAC' },
    { label: 'IUB', query: 'IUB' },
    { label: 'CSE110', query: 'CSE110' },
    { label: 'Formula Sheet', query: 'Formula Sheet' },
    { label: 'Admission Prep', query: 'Admission' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/resources?search=${encodeURIComponent(query.trim())}`);
    } else {
      router.push('/resources');
    }
  };

  const handleTagClick = (tagQuery: string) => {
    router.push(`/resources?search=${encodeURIComponent(tagQuery)}`);
  };

  return (
    <div className="w-full max-w-2xl space-y-3">
      {/* Search Input Bar */}
      <form
        onSubmit={handleSearch}
        className="relative w-full flex items-center bg-[#001F3F]/90 backdrop-blur-md rounded-2xl border border-slate-700/80 p-1.5 shadow-2xl focus-within:border-[#8BD81B] focus-within:ring-2 focus-within:ring-[#8BD81B]/30 transition-all duration-200"
      >
        <div className="pl-4 pr-1 text-slate-400">
          <Search className="w-5 h-5 text-slate-400" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search courses, universities, past papers (e.g. CSE110, NSU)..."
          className="w-full bg-transparent px-3 py-3 text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none"
        />
        <button
          type="submit"
          className="h-11 px-5 shrink-0 rounded-xl bg-gradient-to-r from-[#009CD4] via-[#8BD81B] to-[#84CC16] hover:brightness-110 flex items-center justify-center text-[#002244] font-black text-sm shadow-md shadow-[#84CC16]/20 transition-all active:scale-95 cursor-pointer"
        >
          <span>Find Notes</span>
        </button>
      </form>

      {/* Popular Quick Search Pills */}
      <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs text-slate-400">
        <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 pr-1">
          <Sparkles className="w-3 h-3 text-[#8BD81B]" />
          Popular:
        </span>
        {popularTags.map((tag) => (
          <button
            key={tag.label}
            type="button"
            onClick={() => handleTagClick(tag.query)}
            className="px-2.5 py-1 rounded-lg bg-[#001D38] hover:bg-[#003366] text-slate-300 hover:text-white border border-[#003366] hover:border-[#8BD81B]/50 transition-all text-[11px] font-medium cursor-pointer"
          >
            {tag.label}
          </button>
        ))}
      </div>
    </div>
  );
};
