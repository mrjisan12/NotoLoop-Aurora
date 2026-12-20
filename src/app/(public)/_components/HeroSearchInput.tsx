'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, FileText, Store, ArrowUpRight, Loader2 } from 'lucide-react';
import { useGetResourcesQuery } from '@/store/api/endpoints';
import { resolveMediaUrl } from '@/lib/apiConfig';

export const HeroSearchInput: React.FC = () => {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setDebouncedQuery('');
      return;
    }
    const timer = window.setTimeout(() => {
      setDebouncedQuery(trimmed);
    }, 200);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const { data, isFetching } = useGetResourcesQuery(
    { search: debouncedQuery, limit: 8 },
    { skip: debouncedQuery.length === 0 }
  );

  const suggestions = debouncedQuery ? data?.items ?? [] : [];
  const showDropdown = isOpen && query.trim().length > 0;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && suggestions[activeIndex]) {
      setIsOpen(false);
      router.push(`/resources/${suggestions[activeIndex].slug}`);
      return;
    }
    setIsOpen(false);
    if (query.trim()) {
      router.push(`/resources?search=${encodeURIComponent(query.trim())}`);
    } else {
      router.push('/resources');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showDropdown) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl z-30">
      {/* Search Input Bar */}
      <form
        onSubmit={handleSearch}
        className="relative w-full flex items-center bg-[#001F3F]/90 backdrop-blur-md rounded-2xl border border-slate-700/80 p-1 sm:p-1.5 shadow-2xl focus-within:border-[#8BD81B] focus-within:ring-2 focus-within:ring-[#8BD81B]/30 transition-all duration-200"
      >
        <button
          type="submit"
          aria-label="Search notes"
          className="pl-2.5 sm:pl-4 pr-1 text-slate-400 hover:text-[#8BD81B] transition-colors shrink-0 cursor-pointer"
        >
          <Search className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
        <input
          type="text"
          value={query}
          onFocus={() => {
            if (query.trim()) setIsOpen(true);
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search notes, courses, unis..."
          aria-label="Search study notes"
          aria-expanded={showDropdown}
          autoComplete="off"
          className="w-full min-w-0 bg-transparent px-2 sm:px-3 py-2.5 sm:py-3 text-xs sm:text-base text-white placeholder-slate-400 focus:outline-none"
        />
        <button
          type="submit"
          className="h-10 sm:h-11 px-3.5 sm:px-5 shrink-0 rounded-xl bg-gradient-to-r from-[#009CD4] via-[#8BD81B] to-[#84CC16] hover:brightness-110 flex items-center justify-center text-[#002244] font-black text-xs sm:text-sm shadow-md shadow-[#84CC16]/20 transition-all active:scale-95 cursor-pointer"
        >
          <span>Find Notes</span>
        </button>
      </form>

      {/* Google-style Live Note Suggestions Dropdown */}
      {showDropdown && (
        <div className="absolute left-0 right-0 mt-2 z-50 rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden text-left animate-in fade-in slide-in-from-top-1 duration-150">
          {/* Top query row */}
          <Link
            href={`/resources?search=${encodeURIComponent(query.trim())}`}
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-between gap-3 px-4 py-2.5 bg-slate-50/80 border-b border-slate-100 hover:bg-slate-100 transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-[#003366] truncate">
                {query.trim()}
              </span>
            </div>
            <span className="text-[11px] font-bold text-slate-500 shrink-0 flex items-center gap-1">
              <span>All results</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          {isFetching && suggestions.length === 0 ? (
            <div className="flex items-center justify-center gap-2 py-6 text-xs text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-[#003366]" />
              <span>Searching notes...</span>
            </div>
          ) : suggestions.length === 0 ? (
            <div className="py-5 px-4 text-center text-xs text-slate-500">
              No matching notes found for &ldquo;{query.trim()}&rdquo;. Press Enter to browse all resources.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 max-h-[380px] overflow-y-auto">
              {suggestions.map((item, idx) => {
                const thumbSrc = resolveMediaUrl(item.thumbnail_url);
                const isHighlighted = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <Link
                      href={`/resources/${item.slug}`}
                      onClick={() => setIsOpen(false)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex items-center gap-3 px-3.5 py-2.5 transition-colors ${
                        isHighlighted ? 'bg-[#ECF9D6]/50' : 'hover:bg-slate-50'
                      }`}
                    >
                      {/* Note Thumbnail */}
                      <div className="w-10 h-11 rounded-lg border border-slate-200 bg-slate-100 overflow-hidden shrink-0 flex items-center justify-center">
                        {thumbSrc ? (
                          <img
                            src={thumbSrc}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <FileText className="w-4 h-4 text-slate-400" />
                        )}
                      </div>

                      {/* Note Title & Store Name */}
                      <div className="flex-1 min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-[#0B1B3D] truncate">
                          {item.title}
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-0.5 truncate">
                          <Store className="w-3 h-3 text-[#84CC16] shrink-0" />
                          <span className="font-semibold text-[#003366] truncate">
                            {item.seller?.store_name || 'Student Store'}
                          </span>
                          {item.course_code ? (
                            <span className="text-slate-400 shrink-0">· {item.course_code}</span>
                          ) : null}
                        </div>
                      </div>

                      {/* Price */}
                      <span className="text-xs font-black text-[#003366] shrink-0 px-2 py-0.5 rounded-md bg-slate-100">
                        {item.price === 0 ? 'Free' : `${item.price} BDT`}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};
