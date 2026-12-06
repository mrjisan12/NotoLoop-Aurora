'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Search,
  Check,
  ChevronDown,
  Building2,
  X,
  PlusCircle,
} from 'lucide-react';
import {
  StudyLevel,
  InstitutionItem,
  getInstitutionsByLevel,
} from '@/constants/institutions';

interface SearchableInstitutionSelectProps {
  studyLevel: StudyLevel;
  value: string;
  onChange: (value: string, item?: InstitutionItem) => void;
  error?: string;
}

export const SearchableInstitutionSelect: React.FC<SearchableInstitutionSelectProps> = ({
  studyLevel,
  value,
  onChange,
  error,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Get current level's institution list
  const availableInstitutions = useMemo(() => {
    return getInstitutionsByLevel(studyLevel);
  }, [studyLevel]);

  // Filter based on search query
  const filteredInstitutions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return availableInstitutions;

    return availableInstitutions.filter(
      (inst) =>
        inst.name.toLowerCase().includes(q) ||
        inst.shortName.toLowerCase().includes(q)
    );
  }, [availableInstitutions, searchQuery]);

  // Find currently selected item object if any
  const selectedItem = useMemo(() => {
    if (!value) return null;
    return (
      availableInstitutions.find(
        (i) =>
          i.id === value ||
          i.name === value ||
          `${i.name} - ${i.shortName}` === value ||
          i.shortName.toLowerCase() === value.toLowerCase()
      ) || null
    );
  }, [availableInstitutions, value]);

  const displayText = useMemo(() => {
    if (!value) return '';
    if (selectedItem) {
      return `${selectedItem.name} - ${selectedItem.shortName}`;
    }
    return value;
  }, [value, selectedItem]);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      // Auto-focus search input when opened
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (item: InstitutionItem) => {
    onChange(`${item.name} - ${item.shortName}`, item);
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
    <div ref={containerRef} className="relative w-full">
      {/* Dropdown Trigger Box */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full text-left pl-10 pr-9 py-2 rounded-xl border bg-white transition-all cursor-pointer flex items-center justify-between gap-2 shadow-2xs ${
          isOpen
            ? 'border-[#003366] ring-2 ring-[#84CC16]/30'
            : error
            ? 'border-rose-300'
            : 'border-slate-200 hover:border-slate-300'
        }`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />

        <span className="flex-1 min-w-0 pr-1 truncate block">
          {displayText ? (
            <span className="font-semibold text-slate-900 text-xs sm:text-sm truncate block">
              {displayText}
            </span>
          ) : (
            <span className="text-slate-400 text-xs sm:text-sm">
              Search or select institution...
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
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-[#003366]' : ''
            }`}
          />
        </span>
      </button>

      {/* Floating Searchable Menu Panel */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          {/* Search Header */}
          <div className="p-2 border-b border-slate-100 bg-slate-50/70">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type to search (e.g. NSU, Mastermind, NDC)..."
                className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16] focus:border-transparent transition-all"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (filteredInstitutions.length > 0) {
                      handleSelect(filteredInstitutions[0]);
                    } else if (searchQuery.trim()) {
                      handleUseCustom();
                    }
                  } else if (e.key === 'Escape') {
                    setIsOpen(false);
                  }
                }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Clean Single-Line Options List: main name - acronym */}
          <div className="max-h-56 overflow-y-auto p-1.5 space-y-0.5">
            {filteredInstitutions.map((item) => {
              const itemFormatted = `${item.name} - ${item.shortName}`;
              const isSelected =
                value === item.name ||
                value === itemFormatted ||
                value === item.id ||
                value === item.shortName;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs sm:text-sm flex items-center justify-between gap-2.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#003366] text-white font-bold shadow-2xs'
                      : 'hover:bg-slate-100 text-slate-800 font-medium'
                  }`}
                >
                  <span className="truncate">
                    {item.name} - <span className={isSelected ? 'text-[#84CC16]' : 'text-slate-500 font-semibold'}>{item.shortName}</span>
                  </span>

                  {isSelected && (
                    <Check className="w-4 h-4 text-[#84CC16] shrink-0" />
                  )}
                </button>
              );
            })}

            {/* Custom Option if no matches or to allow typing non-listed institute */}
            {searchQuery.trim() && (
              <button
                type="button"
                onClick={handleUseCustom}
                className="w-full text-left px-3 py-2 rounded-xl text-xs flex items-center gap-2 bg-slate-50 hover:bg-slate-100 border border-dashed border-slate-300 text-[#003366] font-bold transition-all cursor-pointer mt-1"
              >
                <PlusCircle className="w-4 h-4 text-[#84CC16] shrink-0" />
                <span className="truncate">
                  Use: &quot;{searchQuery.trim()}&quot;
                </span>
              </button>
            )}

            {filteredInstitutions.length === 0 && !searchQuery.trim() && (
              <div className="p-4 text-center text-xs text-slate-400">
                No institutions found for this study level.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
