import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Code,
  Briefcase,
  TrendingUp,
  Zap,
  Calculator,
  Atom,
  FlaskConical,
  Dna,
  Scale,
  Pill,
  Building2,
  BookOpen,
  FileText,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { UNIVERSITIES } from '@/constants/mockData';
import { UniversityBadge } from '@/components/cards/UniversityBadge';

export const BrowseUniversityAndLevel: React.FC = () => {
  const levels = [
    { name: 'O-Level', query: 'O-Level', count: '140+ notes' },
    { name: 'A-Level', query: 'A-Level', count: '290+ notes' },
    { name: 'University', query: 'University', count: '850+ notes' },
  ];

  const popularSubjects = [
    {
      name: 'Computer Science (CSE)',
      query: 'CSE',
      icon: Code,
      color: 'text-[#84CC16] bg-emerald-50 border-emerald-200/60',
    },
    {
      name: 'Business Administration (BBA)',
      query: 'BBA',
      icon: Briefcase,
      color: 'text-[#009CD4] bg-sky-50 border-sky-200/60',
    },
    {
      name: 'Economics',
      query: 'Economics',
      icon: TrendingUp,
      color: 'text-amber-600 bg-amber-50 border-amber-200/60',
    },
    {
      name: 'Electrical Engineering (EEE)',
      query: 'EEE',
      icon: Zap,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200/60',
    },
    {
      name: 'Mathematics',
      query: 'Mathematics',
      icon: Calculator,
      color: 'text-rose-600 bg-rose-50 border-rose-200/60',
    },
    {
      name: 'Physics',
      query: 'Physics',
      icon: Atom,
      color: 'text-cyan-600 bg-cyan-50 border-cyan-200/60',
    },
    {
      name: 'Chemistry',
      query: 'Chemistry',
      icon: FlaskConical,
      color: 'text-purple-600 bg-purple-50 border-purple-200/60',
    },
    {
      name: 'Biology & Life Sciences',
      query: 'Biology',
      icon: Dna,
      color: 'text-teal-600 bg-teal-50 border-teal-200/60',
    },
    {
      name: 'Law & Human Rights',
      query: 'Law',
      icon: Scale,
      color: 'text-blue-600 bg-blue-50 border-blue-200/60',
    },
    {
      name: 'Pharmacy',
      query: 'Pharmacy',
      icon: Pill,
      color: 'text-emerald-700 bg-lime-50 border-lime-200/60',
    },
    {
      name: 'Civil Engineering (CE)',
      query: 'Civil Engineering',
      icon: Building2,
      color: 'text-slate-700 bg-slate-100 border-slate-200/60',
    },
    {
      name: 'English Literature',
      query: 'English',
      icon: BookOpen,
      color: 'text-violet-600 bg-violet-50 border-violet-200/60',
    },
  ];

  const docTypes = [
    { name: 'Lecture Notes', type: 'Notes', icon: FileText, color: 'text-[#84CC16]' },
    { name: 'Solved Question Banks', type: 'Question Bank', icon: HelpCircle, color: 'text-[#009CD4]' },
    { name: 'Formula Cheat Sheets', type: 'Formula Sheet', icon: Sparkles, color: 'text-amber-500' },
  ];

  return (
    <section className="py-10 sm:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column (8 Columns): Browse by University + Browse by Subjects */}
          <div className="lg:col-span-8 space-y-8">
            {/* 1. Browse by University */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#003366] tracking-tight">
                    Browse by University
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Syllabus-aligned study packs from top Bangladeshi universities
                  </p>
                </div>

                <Link
                  href="/resources"
                  className="text-xs sm:text-sm font-bold text-[#003366] hover:text-[#84CC16] flex items-center gap-1 transition-colors shrink-0"
                >
                  <span>View all</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* University Badges Horizontal Wrap */}
              <div className="flex flex-wrap items-center gap-2.5">
                {UNIVERSITIES.map((uni) => (
                  <UniversityBadge key={uni.code} university={uni} />
                ))}

                <Link
                  href="/resources"
                  className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-emerald-50 text-[#003366] text-xs font-bold transition-colors inline-flex items-center justify-center border border-slate-200"
                >
                  + More Universities
                </Link>
              </div>
            </div>

            {/* 2. Browse by Subjects (Under Browse by University) */}
            <div className="pt-6 border-t border-slate-100 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#003366] tracking-tight">
                    Browse by Subjects
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Explore notes across engineering, business, sciences, and law
                  </p>
                </div>

                <Link
                  href="/resources"
                  className="text-xs sm:text-sm font-bold text-[#003366] hover:text-[#84CC16] flex items-center gap-1 transition-colors shrink-0"
                >
                  <span>View all subjects</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Subject Badges Horizontal Wrap */}
              <div className="flex flex-wrap items-center gap-2.5">
                {popularSubjects.map((subj) => {
                  const Icon = subj.icon;
                  return (
                    <Link
                      key={subj.query}
                      href={`/resources?subject=${encodeURIComponent(subj.query)}`}
                      className="group flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200/90 hover:border-[#84CC16] hover:shadow-xs transition-all duration-200 cursor-pointer"
                    >
                      <div
                        className={`w-6 h-6 rounded-lg ${subj.color} border flex items-center justify-center shrink-0`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-bold text-slate-800 group-hover:text-[#003366] transition-colors">
                        {subj.name}
                      </span>
                    </Link>
                  );
                })}

                <Link
                  href="/resources"
                  className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-emerald-50 text-[#003366] text-xs font-bold transition-colors inline-flex items-center justify-center border border-slate-200"
                >
                  + All Subjects
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column (4 Columns): Browse by Level & Document Types */}
          <div className="lg:col-span-4 space-y-8 lg:pl-4 lg:border-l lg:border-slate-100">
            {/* Browse by Level */}
            <div className="space-y-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-[#003366] tracking-tight">
                  Browse by Level
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Academic stage curriculum
                </p>
              </div>

              {/* Level Cards */}
              <div className="flex flex-col gap-2">
                {levels.map((lvl) => (
                  <Link
                    key={lvl.name}
                    href={`/resources?level=${encodeURIComponent(lvl.query)}`}
                    className="flex items-center justify-between p-3 rounded-2xl bg-white border border-slate-200 hover:border-[#84CC16] hover:bg-emerald-50/30 transition-all shadow-xs group"
                  >
                    <span className="text-xs font-bold text-slate-800 group-hover:text-[#003366] transition-colors">
                      {lvl.name}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400 group-hover:text-[#84CC16] transition-colors">
                      {lvl.count}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Popular Resource Types */}
            <div className="pt-6 border-t border-slate-100 space-y-4">
              <div>
                <h4 className="text-base font-black text-[#003366] tracking-tight">
                  Study Material Types
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Filter by resource format
                </p>
              </div>

              <div className="flex flex-col gap-2">
                {docTypes.map((dt) => {
                  const Icon = dt.icon;
                  return (
                    <Link
                      key={dt.type}
                      href={`/resources?type=${encodeURIComponent(dt.type)}`}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 hover:bg-white border border-slate-200/80 hover:border-[#84CC16] transition-all group"
                    >
                      <div className="w-7 h-7 rounded-lg bg-white border border-slate-200/70 flex items-center justify-center shrink-0">
                        <Icon className={`w-3.5 h-3.5 ${dt.color}`} />
                      </div>
                      <span className="text-xs font-bold text-slate-700 group-hover:text-[#003366] transition-colors">
                        {dt.name}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
