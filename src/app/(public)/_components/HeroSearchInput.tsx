'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export const HeroSearchInput: React.FC = () => {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/resources?search=${encodeURIComponent(query.trim())}`);
    } else {
      router.push('/resources');
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="relative w-full max-w-2xl flex items-center bg-[#151235]/90 backdrop-blur-md rounded-full border border-purple-500/40 p-1.5 shadow-2xl shadow-purple-950/60 focus-within:border-purple-400 focus-within:ring-2 focus-within:ring-purple-500/30 transition-all"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search a subject, university, resource, or creator..."
        className="w-full bg-transparent px-5 py-3 text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none"
      />
      <button
        type="submit"
        className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 flex items-center justify-center text-white shadow-lg shadow-purple-600/40 transition-transform active:scale-95"
        aria-label="Search"
      >
        <Search className="w-5 h-5" />
      </button>
    </form>
  );
};

