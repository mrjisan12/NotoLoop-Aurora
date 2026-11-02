'use client';

import React, { useState } from 'react';
import { ChevronUp, ChevronDown, Check, Star } from 'lucide-react';
import { UNIVERSITIES } from '@/constants/mockData';

export interface FilterState {
  universities: string[];
  levels: string[];
  subjects: string[];
  docTypes: string[];
  maxPrice: number;
  minRating: number;
}

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onReset: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onChange,
  onReset,
}) => {
  // Collapsible accordion section states
  const [openSections, setOpenSections] = useState({
    university: true,
    level: true,
    subject: true,
    docType: true,
    price: true,
    rating: true,
  });

  const [showMoreUni, setShowMoreUni] = useState(false);
  const [showMoreSubjects, setShowMoreSubjects] = useState(false);

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleItem = (category: 'universities' | 'levels' | 'subjects' | 'docTypes', item: string) => {
    const list = [...filters[category]];
    const index = list.indexOf(item);
    if (index > -1) {
      list.splice(index, 1);
    } else {
      list.push(item);
    }
    onChange({ ...filters, [category]: list });
  };

  const levels = ['O-Level', 'A-Level', 'University'];
  const allSubjects = [
    'CSE',
    'BBA',
    'Economics',
    'Architecture',
    'Law',
    'Engineering',
    'Biology',
    'Chemistry',
    'Physics',
    'Mathematics',
  ];
  const displayedSubjects = showMoreSubjects ? allSubjects : allSubjects.slice(0, 7);

  const docTypes = [
    'Notes',
    'Question Bank',
    'Past Paper',
    'Study Guide',
    'Formula Sheet',
  ];

  const displayedUnis = showMoreUni ? UNIVERSITIES : UNIVERSITIES.slice(0, 7);

  return (
    <div className="w-full bg-white text-slate-800 pr-4 sm:pr-6 select-none">
      {/* Filters Title & Clear all Header */}
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100">
        <h3 className="text-base font-bold text-slate-900 tracking-tight">
          Filters
        </h3>
        <button
          onClick={onReset}
          className="text-xs font-semibold text-purple-600 hover:text-purple-700 transition-colors cursor-pointer"
        >
          Clear all
        </button>
      </div>

      {/* 1. University Section */}
      <div className="py-3 border-b border-slate-100">
        <div
          onClick={() => toggleSection('university')}
          className="flex items-center justify-between cursor-pointer group"
        >
          <span className="text-sm font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
            University
          </span>
          {openSections.university ? (
            <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-purple-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-purple-600" />
          )}
        </div>

        {openSections.university && (
          <div className="mt-3 space-y-2">
            {displayedUnis.map((uni) => {
              const isChecked = filters.universities.includes(uni.code);
              return (
                <label
                  key={uni.code}
                  onClick={() => toggleItem('universities', uni.code)}
                  className="flex items-center gap-2.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer group select-none"
                >
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                      isChecked
                        ? 'bg-purple-600 border-purple-600 text-white shadow-sm'
                        : 'border-slate-300 bg-white group-hover:border-purple-400'
                    }`}
                  >
                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className="font-normal">{uni.code}</span>
                </label>
              );
            })}

            <button
              type="button"
              onClick={() => setShowMoreUni(!showMoreUni)}
              className="text-[11px] font-medium text-slate-400 hover:text-purple-600 pt-0.5 cursor-pointer block"
            >
              {showMoreUni ? '- Less' : '+ More'}
            </button>
          </div>
        )}
      </div>

      {/* 2. Level Section */}
      <div className="py-3 border-b border-slate-100">
        <div
          onClick={() => toggleSection('level')}
          className="flex items-center justify-between cursor-pointer group"
        >
          <span className="text-sm font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
            Level
          </span>
          {openSections.level ? (
            <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-purple-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-purple-600" />
          )}
        </div>

        {openSections.level && (
          <div className="mt-3 space-y-2">
            {levels.map((lvl) => {
              const isChecked = filters.levels.includes(lvl);
              return (
                <label
                  key={lvl}
                  onClick={() => toggleItem('levels', lvl)}
                  className="flex items-center gap-2.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer group select-none"
                >
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                      isChecked
                        ? 'bg-purple-600 border-purple-600 text-white shadow-sm'
                        : 'border-slate-300 bg-white group-hover:border-purple-400'
                    }`}
                  >
                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className="font-normal">{lvl}</span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. Subject Section */}
      <div className="py-3 border-b border-slate-100">
        <div
          onClick={() => toggleSection('subject')}
          className="flex items-center justify-between cursor-pointer group"
        >
          <span className="text-sm font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
            Subject
          </span>
          {openSections.subject ? (
            <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-purple-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-purple-600" />
          )}
        </div>

        {openSections.subject && (
          <div className="mt-3 space-y-2">
            {displayedSubjects.map((sub) => {
              const isChecked = filters.subjects.includes(sub);
              return (
                <label
                  key={sub}
                  onClick={() => toggleItem('subjects', sub)}
                  className="flex items-center gap-2.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer group select-none"
                >
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                      isChecked
                        ? 'bg-purple-600 border-purple-600 text-white shadow-sm'
                        : 'border-slate-300 bg-white group-hover:border-purple-400'
                    }`}
                  >
                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className="font-normal">{sub}</span>
                </label>
              );
            })}

            <button
              type="button"
              onClick={() => setShowMoreSubjects(!showMoreSubjects)}
              className="text-[11px] font-medium text-slate-400 hover:text-purple-600 pt-0.5 cursor-pointer block"
            >
              {showMoreSubjects ? '- Less' : '+ More'}
            </button>
          </div>
        )}
      </div>

      {/* 4. Document Type Section */}
      <div className="py-3 border-b border-slate-100">
        <div
          onClick={() => toggleSection('docType')}
          className="flex items-center justify-between cursor-pointer group"
        >
          <span className="text-sm font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
            Document Type
          </span>
          {openSections.docType ? (
            <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-purple-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-purple-600" />
          )}
        </div>

        {openSections.docType && (
          <div className="mt-3 space-y-2">
            {docTypes.map((type) => {
              const isChecked = filters.docTypes.includes(type);
              return (
                <label
                  key={type}
                  onClick={() => toggleItem('docTypes', type)}
                  className="flex items-center gap-2.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer group select-none"
                >
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                      isChecked
                        ? 'bg-purple-600 border-purple-600 text-white shadow-sm'
                        : 'border-slate-300 bg-white group-hover:border-purple-400'
                    }`}
                  >
                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className="font-normal">{type}</span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 5. Price Range Section */}
      <div className="py-3 border-b border-slate-100">
        <div
          onClick={() => toggleSection('price')}
          className="flex items-center justify-between cursor-pointer group"
        >
          <span className="text-sm font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
            Price Range
          </span>
          {openSections.price ? (
            <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-purple-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-purple-600" />
          )}
        </div>

        {openSections.price && (
          <div className="mt-3 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Up to:</span>
              <span className="font-bold text-purple-600">৳{filters.maxPrice}</span>
            </div>
            <input
              type="range"
              min="50"
              max="500"
              step="10"
              value={filters.maxPrice}
              onChange={(e) =>
                onChange({ ...filters, maxPrice: Number(e.target.value) })
              }
              className="w-full accent-purple-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>৳0</span>
              <span>৳250</span>
              <span>৳500+</span>
            </div>
          </div>
        )}
      </div>

      {/* 6. Rating Section */}
      <div className="py-3">
        <div
          onClick={() => toggleSection('rating')}
          className="flex items-center justify-between cursor-pointer group"
        >
          <span className="text-sm font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
            Rating
          </span>
          {openSections.rating ? (
            <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-purple-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-purple-600" />
          )}
        </div>

        {openSections.rating && (
          <div className="mt-3 space-y-1.5">
            {[4.8, 4.5, 4.0].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() =>
                  onChange({
                    ...filters,
                    minRating: filters.minRating === star ? 0 : star,
                  })
                }
                className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                  filters.minRating === star
                    ? 'bg-purple-50 text-purple-700 font-bold border border-purple-200'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                  <span>{star} &amp; above</span>
                </div>
                <span className="text-[10px] text-slate-400">★</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
