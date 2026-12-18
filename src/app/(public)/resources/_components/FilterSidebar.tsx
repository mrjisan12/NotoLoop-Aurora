'use client';

import React, { useState } from 'react';
import { ChevronUp, ChevronDown, Check, Star } from 'lucide-react';
import { POPULAR_STORES, UNIVERSITIES } from '@/constants/mockData';
import {
  useGetInstitutionsQuery,
  useGetStoresQuery,
  useGetSubjectsQuery,
} from '@/store/api/endpoints';
import { SearchableMultiSelect, SelectOption } from './SearchableMultiSelect';

export interface FilterState {
  stores: string[];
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
    store: true,
    university: true,
    level: true,
    subject: true,
    docType: true,
    price: true,
    rating: true,
  });

  const { data: storesData } = useGetStoresQuery({ limit: 50 });
  const { data: institutionsData } = useGetInstitutionsQuery({ limit: 200 });
  const { data: subjectsData } = useGetSubjectsQuery();

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleItem = (
    category: 'levels' | 'docTypes',
    item: string
  ) => {
    const list = [...filters[category]];
    const index = list.indexOf(item);
    if (index > -1) {
      list.splice(index, 1);
    } else {
      list.push(item);
    }
    onChange({ ...filters, [category]: list });
  };

  const handleStoreChange = (selected: string[]) => {
    onChange({ ...filters, stores: selected });
  };

  const handleUniversityChange = (selected: string[]) => {
    onChange({ ...filters, universities: selected });
  };

  const handleSubjectChange = (selected: string[]) => {
    onChange({ ...filters, subjects: selected });
  };

  const storeOptions: SelectOption[] =
    storesData?.items && storesData.items.length > 0
      ? storesData.items.map((s) => ({
          value: s.store_slug || s.username,
          label: s.store_name,
          subLabel: `@${s.store_slug || s.username}${s.institution_short_name ? ` · ${s.institution_short_name}` : ''}`,
        }))
      : POPULAR_STORES.map((s) => ({
          value: s.username,
          label: s.storeName,
          subLabel: `@${s.username} · ${s.university}`,
        }));

  // Build university options from backend data (fallback to mock)
  const universityOptions: SelectOption[] =
    institutionsData && institutionsData.length > 0
      ? institutionsData.map((inst) => ({
          value: inst.slug || inst.short_name || inst.name,
          label: inst.short_name ? `${inst.short_name} · ${inst.name}` : inst.name,
          subLabel: inst.name,
        }))
      : UNIVERSITIES.map((u) => ({
          value: u.code,
          label: `${u.code} · ${u.fullName}`,
          subLabel: u.fullName,
        }));

  // Comprehensive subject options
  const subjectOptions: SelectOption[] =
    subjectsData && subjectsData.length > 0
      ? subjectsData.map((s) => ({
          value: s.name,
          label: s.name,
        }))
      : [
          { value: 'CSE', label: 'Computer Science (CSE)', subLabel: 'Data Structures, OOP, Web, AI' },
          { value: 'BBA', label: 'Business Administration (BBA)', subLabel: 'Finance, Marketing, Accounting' },
          { value: 'Economics', label: 'Economics', subLabel: 'Microeconomics, Macro, Econometrics' },
          { value: 'EEE', label: 'Electrical Engineering (EEE)', subLabel: 'Circuit Analysis, Signals, Power' },
          { value: 'Architecture', label: 'Architecture', subLabel: 'Design Studio, History, Structures' },
          { value: 'Law', label: 'Law & Human Rights', subLabel: 'Constitutional, Criminal, Corporate' },
          { value: 'Engineering', label: 'General Engineering', subLabel: 'Mechanics, Drawing, Materials' },
          { value: 'Physics', label: 'Physics', subLabel: 'Classical Mechanics, Electromagnetism' },
          { value: 'Mathematics', label: 'Mathematics', subLabel: 'Calculus, Linear Algebra, Statistics' },
          { value: 'Chemistry', label: 'Chemistry', subLabel: 'Organic, Inorganic, Physical' },
          { value: 'Biology', label: 'Biology & Life Sciences', subLabel: 'Genetics, Biochemistry, Physiology' },
          { value: 'Pharmacy', label: 'Pharmacy', subLabel: 'Pharmacology, Pharmaceutics' },
          { value: 'Civil Engineering', label: 'Civil Engineering (CE)', subLabel: 'Fluid Mechanics, Structural Analysis' },
          { value: 'Mechanical Engineering', label: 'Mechanical Engineering (ME)', subLabel: 'Thermodynamics, Machine Design' },
          { value: 'English', label: 'English Literature', subLabel: 'Linguistics, Critical Theory, Composition' },
        ];

  const levels = ['O-Level', 'A-Level', 'University'];

  const docTypes = [
    'Notes',
    'Question Bank',
    'Past Paper',
    'Study Guide',
    'Formula Sheet',
  ];

  return (
    <div className="w-full bg-white text-slate-800 pr-4 sm:pr-6 select-none">
      {/* Filters Title & Clear all Header */}
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100">
        <h3 className="text-base font-bold text-slate-900 tracking-tight">
          Filters
        </h3>
        <button
          onClick={onReset}
          className="text-xs font-semibold text-[#003366] hover:text-[#84CC16] transition-colors cursor-pointer"
        >
          Clear all
        </button>
      </div>

      {/* 0. Searchable Stores Section (before University) */}
      <div className="py-3 border-b border-slate-100">
        <div
          onClick={() => toggleSection('store')}
          className="flex items-center justify-between cursor-pointer group mb-2"
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-900 group-hover:text-[#84CC16] transition-colors">
              Stores
            </span>
            {filters.stores.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-[#003366] text-white text-[10px] font-bold">
                {filters.stores.length}
              </span>
            )}
          </div>
          {openSections.store ? (
            <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-[#84CC16]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#84CC16]" />
          )}
        </div>

        {openSections.store && (
          <div className="mt-2.5">
            <SearchableMultiSelect
              label="Stores"
              placeholder="Search or select student stores..."
              searchPlaceholder="Type store name or @handle..."
              options={storeOptions}
              selectedValues={filters.stores}
              onChange={handleStoreChange}
              initialVisibleCount={8}
            />
          </div>
        )}
      </div>

      {/* 1. Searchable University Section */}
      <div className="py-3 border-b border-slate-100">
        <div
          onClick={() => toggleSection('university')}
          className="flex items-center justify-between cursor-pointer group mb-2"
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-900 group-hover:text-[#84CC16] transition-colors">
              University
            </span>
            {filters.universities.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-[#003366] text-white text-[10px] font-bold">
                {filters.universities.length}
              </span>
            )}
          </div>
          {openSections.university ? (
            <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-[#84CC16]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#84CC16]" />
          )}
        </div>

        {openSections.university && (
          <div className="mt-2.5">
            <SearchableMultiSelect
              label="Universities"
              placeholder="Search or select universities..."
              searchPlaceholder="Type university code or name (e.g. NSU, BRAC)..."
              options={universityOptions}
              selectedValues={filters.universities}
              onChange={handleUniversityChange}
              initialVisibleCount={8}
            />
          </div>
        )}
      </div>

      {/* 2. Level Section */}
      <div className="py-3 border-b border-slate-100">
        <div
          onClick={() => toggleSection('level')}
          className="flex items-center justify-between cursor-pointer group"
        >
          <span className="text-sm font-bold text-slate-900 group-hover:text-[#84CC16] transition-colors">
            Level
          </span>
          {openSections.level ? (
            <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-[#84CC16]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#84CC16]" />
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
                        ? 'bg-[#003366] border-[#003366] text-white shadow-xs'
                        : 'border-slate-300 bg-white group-hover:border-[#84CC16]'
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

      {/* 3. Searchable Subject Section */}
      <div className="py-3 border-b border-slate-100">
        <div
          onClick={() => toggleSection('subject')}
          className="flex items-center justify-between cursor-pointer group mb-2"
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-900 group-hover:text-[#84CC16] transition-colors">
              Subject
            </span>
            {filters.subjects.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-[#003366] text-white text-[10px] font-bold">
                {filters.subjects.length}
              </span>
            )}
          </div>
          {openSections.subject ? (
            <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-[#84CC16]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#84CC16]" />
          )}
        </div>

        {openSections.subject && (
          <div className="mt-2.5">
            <SearchableMultiSelect
              label="Subjects"
              placeholder="Search or select subjects..."
              searchPlaceholder="Type course or subject name (e.g. CSE, Economics)..."
              options={subjectOptions}
              selectedValues={filters.subjects}
              onChange={handleSubjectChange}
              initialVisibleCount={8}
            />
          </div>
        )}
      </div>

      {/* 4. Document Type Section */}
      <div className="py-3 border-b border-slate-100">
        <div
          onClick={() => toggleSection('docType')}
          className="flex items-center justify-between cursor-pointer group"
        >
          <span className="text-sm font-bold text-slate-900 group-hover:text-[#84CC16] transition-colors">
            Document Type
          </span>
          {openSections.docType ? (
            <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-[#84CC16]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#84CC16]" />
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
                        ? 'bg-[#003366] border-[#003366] text-white shadow-xs'
                        : 'border-slate-300 bg-white group-hover:border-[#84CC16]'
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
          <span className="text-sm font-bold text-slate-900 group-hover:text-[#84CC16] transition-colors">
            Price Range
          </span>
          {openSections.price ? (
            <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-[#84CC16]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#84CC16]" />
          )}
        </div>

        {openSections.price && (
          <div className="mt-3 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Up to:</span>
              <span className="font-bold text-[#003366]">৳{filters.maxPrice}</span>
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
              className="w-full accent-[#84CC16] cursor-pointer h-1.5 bg-slate-200 rounded-lg"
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
          <span className="text-sm font-bold text-slate-900 group-hover:text-[#84CC16] transition-colors">
            Rating
          </span>
          {openSections.rating ? (
            <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-[#84CC16]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#84CC16]" />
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
                    ? 'bg-emerald-50 text-[#003366] font-bold border border-emerald-300'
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
