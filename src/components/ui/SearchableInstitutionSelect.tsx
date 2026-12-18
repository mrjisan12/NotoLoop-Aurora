'use client';

import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import {
  Search,
  Check,
  ChevronDown,
  Building2,
  X,
  PlusCircle,
  Sparkles,
  Loader2,
} from 'lucide-react';
import {
  StudyLevel,
  InstitutionItem,
  getInstitutionsByLevel,
} from '@/constants/institutions';
import { Modal } from '@/components/ui/Modal';
import { resolveMediaUrl } from '@/lib/apiConfig';
import { useGetInstitutionsPageQuery } from '@/store/api/endpoints';
import type { InstitutionRead } from '@/types/api';

interface ExtendedInstitutionOption extends InstitutionItem {
  slug?: string;
  logoUrl?: string | null;
  isPopular?: boolean;
}

interface SearchableInstitutionSelectProps {
  studyLevel: StudyLevel;
  value: string;
  onChange: (value: string, item?: InstitutionItem) => void;
  error?: string;
}

const PAGE_LIMIT = 10;

function mapInstitution(inst: InstitutionRead): ExtendedInstitutionOption {
  return {
    id: String(inst.id),
    slug: inst.slug,
    name: inst.name,
    shortName: inst.short_name || inst.slug.toUpperCase(),
    category: '',
    location: '',
    logoUrl: resolveMediaUrl(inst.logo_url),
    isPopular: inst.is_popular,
  };
}

export const SearchableInstitutionSelect: React.FC<SearchableInstitutionSelectProps> = ({
  studyLevel,
  value,
  onChange,
  error,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [offset, setOffset] = useState(0);
  const [accumulated, setAccumulated] = useState<ExtendedInstitutionOption[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
      setOffset(0);
    }, 220);
    return () => clearTimeout(t);
  }, [searchQuery]);

  // Reset pagination when studyLevel changes
  useEffect(() => {
    setOffset(0);
    setAccumulated([]);
  }, [studyLevel]);

  const {
    data: pageData,
    isLoading,
    isFetching,
    isError,
  } = useGetInstitutionsPageQuery({
    study_level: studyLevel,
    search: debouncedSearch || undefined,
    limit: PAGE_LIMIT,
    offset,
  });

  useEffect(() => {
    if (!pageData?.items) return;
    const mapped = pageData.items.map((inst) => mapInstitution(inst));
    if (offset === 0) {
      setAccumulated(mapped);
    } else {
      setAccumulated((prev) => {
        const seen = new Set(prev.map((p) => p.id));
        const next = mapped.filter((m) => !seen.has(m.id));
        return [...prev, ...next];
      });
    }
  }, [pageData, offset, studyLevel]);

  const fallbackOptions: ExtendedInstitutionOption[] = useMemo(() => {
    const all = getInstitutionsByLevel(studyLevel);
    if (!debouncedSearch) return all;
    const q = debouncedSearch.toLowerCase();
    return all.filter(
      (inst) =>
        inst.name.toLowerCase().includes(q) ||
        inst.shortName.toLowerCase().includes(q)
    );
  }, [studyLevel, debouncedSearch]);

  const displayedInstitutions: ExtendedInstitutionOption[] =
    isError && accumulated.length === 0 ? fallbackOptions : accumulated;

  const totalAvailable = isError
    ? fallbackOptions.length
    : (pageData?.total ?? accumulated.length);
  const hasMore = !isError && accumulated.length < totalAvailable;

  const selectedItem = useMemo(() => {
    if (!value) return null;
    const lowerVal = value.toLowerCase();
    const pool = accumulated.length > 0 ? accumulated : fallbackOptions;
    return (
      pool.find(
        (i) =>
          i.id === value ||
          i.name.toLowerCase() === lowerVal ||
          `${i.name} - ${i.shortName}`.toLowerCase() === lowerVal ||
          i.shortName.toLowerCase() === lowerVal ||
          (i.slug || '').toLowerCase() === lowerVal
      ) || null
    );
  }, [accumulated, fallbackOptions, value]);

  const displayText = useMemo(() => {
    if (!value) return '';
    if (selectedItem) {
      return selectedItem.shortName
        ? `${selectedItem.name} (${selectedItem.shortName})`
        : selectedItem.name;
    }
    return value;
  }, [value, selectedItem]);

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => searchInputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const handleListScroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      if (!hasMore || isFetching) return;
      const el = e.currentTarget;
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 64) {
        setOffset(accumulated.length);
      }
    },
    [hasMore, isFetching, accumulated.length]
  );

  const handleSelect = (item: ExtendedInstitutionOption) => {
    const formatted = item.shortName ? `${item.name} - ${item.shortName}` : item.name;
    onChange(formatted, item);
    setSearchQuery('');
    setIsOpen(false);
  };

  const handleUseCustom = () => {
    const custom = searchQuery.trim();
    if (custom) {
      onChange(custom);
      setSearchQuery('');
      setIsOpen(false);
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange('');
    setSearchQuery('');
  };

  return (
    <>
      {/* Trigger Field — shows selected institution with its logo */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`w-full text-left px-3 py-2 rounded-xl border bg-white transition-all cursor-pointer flex items-center justify-between gap-2.5 shadow-2xs ${
          isOpen
            ? 'border-[#003366] ring-2 ring-[#84CC16]/30'
            : error
            ? 'border-rose-300'
            : 'border-slate-200 hover:border-slate-300'
        }`}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <span className="flex items-center gap-2.5 min-w-0 flex-1">
          {selectedItem?.logoUrl ? (
            <img
              src={selectedItem.logoUrl}
              alt={selectedItem.name}
              width={24}
              height={24}
              className="w-6 h-6 rounded-md object-contain bg-white border border-slate-100 shrink-0"
            />
          ) : (
            <span className="w-6 h-6 rounded-md bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
              <Building2 className="w-3.5 h-3.5" />
            </span>
          )}

          {displayText ? (
            <span className="font-semibold text-slate-900 text-xs sm:text-sm truncate block">
              {displayText}
            </span>
          ) : (
            <span className="text-slate-400 text-xs sm:text-sm truncate block">
              Click to search &amp; select institution...
            </span>
          )}
        </span>

        <span className="flex items-center gap-1 shrink-0">
          {value && (
            <span
              onClick={handleClear}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
              title="Clear selection"
            >
              <X className="w-3.5 h-3.5" />
            </span>
          )}
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </span>
      </button>

      {/* Spacious Searchable Institution Picker Modal with Infinite Scroll */}
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Select Your Institution"
        description="Top popular institutions appear first. Scroll down to load more or search by name."
        maxWidth="lg"
      >
        <div className="space-y-4">
          {/* Search Input */}
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search institution (e.g. North South University, NSU, BUET)..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#84CC16] focus:border-[#003366] transition-all"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  if (displayedInstitutions.length > 0) {
                    handleSelect(displayedInstitutions[0]);
                  } else if (searchQuery.trim()) {
                    handleUseCustom();
                  }
                }
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Section Label */}
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
            <span className="flex items-center gap-1.5">
              {!debouncedSearch && <Sparkles className="w-3.5 h-3.5 text-[#84CC16]" />}
              {debouncedSearch
                ? `Search results (${totalAvailable})`
                : 'Top Institutions First · Scroll for more'}
            </span>
            <span>
              {displayedInstitutions.length} / {totalAvailable} loaded
            </span>
          </div>

          {/* Scrollable Institution Cards List */}
          <div
            onScroll={handleListScroll}
            className="max-h-[55vh] overflow-y-auto space-y-2 pr-1"
          >
            {isLoading && displayedInstitutions.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-400">
                Loading institutions...
              </div>
            ) : displayedInstitutions.length > 0 ? (
              displayedInstitutions.map((item) => {
                const itemFormatted = item.shortName
                  ? `${item.name} - ${item.shortName}`
                  : item.name;
                const lowerVal = value.toLowerCase();
                const isSelected =
                  Boolean(value) &&
                  (value === item.id ||
                    item.name.toLowerCase() === lowerVal ||
                    itemFormatted.toLowerCase() === lowerVal ||
                    item.shortName.toLowerCase() === lowerVal ||
                    (item.slug || '').toLowerCase() === lowerVal);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className={`w-full text-left p-3 rounded-2xl border flex items-center justify-between gap-3 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#003366] text-white border-[#003366] shadow-sm'
                        : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200/90 hover:border-[#84CC16]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      {item.logoUrl ? (
                        <img
                          src={item.logoUrl}
                          alt={item.name}
                          width={40}
                          height={40}
                          loading="lazy"
                          className="w-10 h-10 rounded-xl object-contain bg-white border border-slate-100 p-1 shrink-0"
                        />
                      ) : (
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs shrink-0 ${
                            isSelected
                              ? 'bg-white/15 text-[#84CC16]'
                              : 'bg-emerald-50 text-[#65A30D]'
                          }`}
                        >
                          {(item.shortName || item.name).slice(0, 3).toUpperCase()}
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs sm:text-sm font-bold truncate">
                            {item.name}
                          </span>
                          {item.shortName && (
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold shrink-0 ${
                                isSelected
                                  ? 'bg-[#84CC16] text-[#003366]'
                                  : 'bg-slate-100 text-[#003366]'
                              }`}
                            >
                              {item.shortName}
                            </span>
                          )}
                          {item.isPopular && (
                            <span
                              className={`px-1.5 py-0.5 rounded-md text-[9px] font-bold shrink-0 ${
                                isSelected
                                  ? 'bg-white/15 text-[#BEF264]'
                                  : 'bg-emerald-50 text-[#65A30D]'
                              }`}
                            >
                              Popular
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {isSelected && (
                      <Check className="w-5 h-5 text-[#84CC16] shrink-0" />
                    )}
                  </button>
                );
              })
            ) : (
              <div className="py-8 text-center text-xs text-slate-400">
                No matching institution found.
              </div>
            )}

            {isFetching && displayedInstitutions.length > 0 && (
              <div className="py-3 flex items-center justify-center gap-2 text-xs text-slate-500">
                <Loader2 className="w-4 h-4 animate-spin text-[#003366]" />
                <span>Loading more institutions...</span>
              </div>
            )}

            {searchQuery.trim() && (
              <button
                type="button"
                onClick={handleUseCustom}
                className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs flex items-center gap-2 bg-slate-50 hover:bg-slate-100 border border-dashed border-slate-300 text-[#003366] font-bold transition-all cursor-pointer mt-2"
              >
                <PlusCircle className="w-4 h-4 text-[#84CC16] shrink-0" />
                <span className="truncate">
                  Use custom institution: &quot;{searchQuery.trim()}&quot;
                </span>
              </button>
            )}
          </div>
        </div>
      </Modal>
    </>
  );
};
