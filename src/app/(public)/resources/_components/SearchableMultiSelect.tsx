'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, Check, X, Sparkles } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  subLabel?: string;
}

interface SearchableMultiSelectProps {
  label: string;
  placeholder?: string;
  searchPlaceholder?: string;
  options: SelectOption[];
  selectedValues: string[];
  onChange: (selected: string[]) => void;
  initialVisibleCount?: number;
}

export const SearchableMultiSelect: React.FC<SearchableMultiSelectProps> = ({
  label,
  placeholder = 'Select...',
  searchPlaceholder = 'Search...',
  options,
  selectedValues,
  onChange,
  initialVisibleCount = 8,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllWhenEmpty, setShowAllWhenEmpty] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Auto focus search input when opening dropdown
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    } else {
      setSearchQuery('');
      setShowAllWhenEmpty(false);
    }
  }, [isOpen]);

  const toggleOption = (val: string) => {
    const next = [...selectedValues];
    const idx = next.indexOf(val);
    if (idx > -1) {
      next.splice(idx, 1);
    } else {
      next.push(val);
    }
    onChange(next);
  };

  const removeOption = (val: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(selectedValues.filter((v) => v !== val));
  };

  const clearAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange([]);
  };

  // Filter options based on search query
  const trimmedQuery = searchQuery.trim().toLowerCase();
  const filteredOptions = options.filter((opt) => {
    if (!trimmedQuery) return true;
    return (
      opt.label.toLowerCase().includes(trimmedQuery) ||
      opt.value.toLowerCase().includes(trimmedQuery) ||
      (opt.subLabel && opt.subLabel.toLowerCase().includes(trimmedQuery))
    );
  });

  // If query is empty, limit initially to initialVisibleCount unless expanded
  const displayedOptions =
    trimmedQuery || showAllWhenEmpty
      ? filteredOptions
      : filteredOptions.slice(0, initialVisibleCount);

  const hasSelected = selectedValues.length > 0;

  return (
    <div className="relative w-full" ref={containerRef}>
      {/* Trigger Button / Box */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full min-h-[40px] px-3 py-2 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-2 select-none ${
          isOpen
            ? 'border-[#003366] ring-2 ring-[#003366]/15 bg-white shadow-sm'
            : hasSelected
            ? 'border-[#003366]/40 bg-slate-50/60 hover:border-[#003366]'
            : 'border-slate-200 bg-white hover:border-slate-300'
        }`}
      >
        <div className="flex-1 flex flex-wrap items-center gap-1.5 min-w-0">
          {!hasSelected ? (
            <span className="text-xs text-slate-400 font-normal truncate">
              {placeholder}
            </span>
          ) : (
            <div className="flex flex-wrap items-center gap-1">
              <span className="px-2 py-0.5 rounded-md bg-[#003366] text-white text-[10px] font-bold">
                {selectedValues.length} selected
              </span>
              {selectedValues.slice(0, 2).map((val) => {
                const opt = options.find((o) => o.value === val);
                const display = opt ? opt.label : val;
                return (
                  <span
                    key={val}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-[#003366] border border-slate-200 text-[10px] font-bold"
                  >
                    <span className="truncate max-w-[90px]">{display}</span>
                    <button
                      type="button"
                      onClick={(e) => removeOption(val, e)}
                      className="hover:text-rose-500 transition-colors"
                      aria-label="Remove"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </span>
                );
              })}
              {selectedValues.length > 2 && (
                <span className="text-[10px] text-slate-500 font-semibold">
                  +{selectedValues.length - 2} more
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0 text-slate-400">
          {hasSelected && (
            <button
              type="button"
              onClick={clearAll}
              className="text-[10px] text-slate-400 hover:text-rose-600 font-medium px-1 cursor-pointer"
              title="Clear selection"
            >
              Clear
            </button>
          )}
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-[#003366]' : ''
            }`}
          />
        </div>
      </div>

      {/* Floating Searchable Dropdown Menu */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          {/* Search Input Bar */}
          <div className="p-2.5 border-b border-slate-100 bg-slate-50/70">
            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-8 pr-7 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#003366] focus:ring-1 focus:ring-[#003366]/20 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Options List */}
          <div className="max-h-56 overflow-y-auto p-1.5 space-y-0.5 select-none">
            {displayedOptions.length === 0 ? (
              <div className="py-6 px-3 text-center text-xs text-slate-400">
                No matching {label.toLowerCase()} found
              </div>
            ) : (
              displayedOptions.map((opt) => {
                const isSelected = selectedValues.includes(opt.value);
                return (
                  <div
                    key={opt.value}
                    onClick={() => toggleOption(opt.value)}
                    className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-slate-100/90 text-[#003366] font-bold'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-normal'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0 pr-2">
                      {/* Checkbox Box */}
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-all ${
                          isSelected
                            ? 'bg-[#003366] border-[#003366] text-white shadow-xs'
                            : 'border-slate-300 bg-white group-hover:border-[#84CC16]'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>

                      <div className="flex flex-col min-w-0">
                        <span className="truncate">{opt.label}</span>
                        {opt.subLabel && (
                          <span className="text-[10px] text-slate-400 font-normal truncate">
                            {opt.subLabel}
                          </span>
                        )}
                      </div>
                    </div>

                    {isSelected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] shrink-0" />
                    )}
                  </div>
                );
              })
            )}

            {/* Show all / Show less toggle if query is empty and options exceed limit */}
            {!trimmedQuery && filteredOptions.length > initialVisibleCount && (
              <button
                type="button"
                onClick={() => setShowAllWhenEmpty(!showAllWhenEmpty)}
                className="w-full text-center py-2 text-[11px] font-bold text-[#003366] hover:text-[#84CC16] border-t border-slate-100 transition-colors cursor-pointer"
              >
                {showAllWhenEmpty
                  ? `Show less`
                  : `+ Show all ${filteredOptions.length} ${label.toLowerCase()}`}
              </button>
            )}
          </div>

          {/* Footer of dropdown with summary & quick action */}
          <div className="px-3 py-2 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-[11px]">
            <span className="text-slate-400">
              {selectedValues.length} of {options.length} selected
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-2.5 py-1 rounded-md bg-[#003366] hover:bg-[#002244] text-white font-bold text-[10px] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Selected Tags Display below the box for quick review */}
      {hasSelected && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {selectedValues.map((val) => {
            const opt = options.find((o) => o.value === val);
            const display = opt ? opt.label : val;
            return (
              <span
                key={val}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-[#003366] border border-slate-200 text-xs font-semibold"
              >
                <span>{display}</span>
                <button
                  type="button"
                  onClick={(e) => removeOption(val, e)}
                  className="hover:text-rose-600 transition-colors cursor-pointer p-0.5"
                  aria-label="Remove"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
};

