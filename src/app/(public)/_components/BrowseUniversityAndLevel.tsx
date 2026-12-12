'use client';

import React, { useMemo, useState } from 'react';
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
  Cpu,
  Globe,
  type LucideIcon,
} from 'lucide-react';
import { UniversityBadge } from '@/components/cards/UniversityBadge';
import { resolveMediaUrl } from '@/lib/apiConfig';
import {
  useGetInstitutionsQuery,
  useGetSubjectsQuery,
} from '@/store/api/endpoints';

interface SubjectVisual {
  icon: LucideIcon;
  color: string;
}

const SUBJECT_VISUAL_RULES: Array<{ keywords: string[]; visual: SubjectVisual }> = [
  {
    keywords: ['cse', 'computer', 'software', 'programming', 'coding', 'ai', 'data', 'it'],
    visual: { icon: Code, color: 'text-[#84CC16] bg-emerald-50 border-emerald-200/60' },
  },
  {
    keywords: ['eee', 'electrical', 'electronic', 'circuit', 'robotics', 'mechatronics'],
    visual: { icon: Zap, color: 'text-indigo-600 bg-indigo-50 border-indigo-200/60' },
  },
  {
    keywords: ['bba', 'business', 'management', 'marketing', 'finance', 'accounting', 'mba'],
    visual: { icon: Briefcase, color: 'text-[#009CD4] bg-sky-50 border-sky-200/60' },
  },
  {
    keywords: ['econ', 'economics', 'banking'],
    visual: { icon: TrendingUp, color: 'text-amber-600 bg-amber-50 border-amber-200/60' },
  },
  {
    keywords: ['math', 'calculus', 'algebra', 'statistics', 'stat', 'geometry'],
    visual: { icon: Calculator, color: 'text-rose-600 bg-rose-50 border-rose-200/60' },
  },
  {
    keywords: ['physics', 'quantum', 'mechanics'],
    visual: { icon: Atom, color: 'text-cyan-600 bg-cyan-50 border-cyan-200/60' },
  },
  {
    keywords: ['chem', 'chemistry', 'organic'],
    visual: { icon: FlaskConical, color: 'text-purple-600 bg-purple-50 border-purple-200/60' },
  },
  {
    keywords: ['bio', 'biology', 'genetics', 'life', 'botany', 'zoology', 'microbiology'],
    visual: { icon: Dna, color: 'text-teal-600 bg-teal-50 border-teal-200/60' },
  },
  {
    keywords: ['law', 'llb', 'legal', 'rights'],
    visual: { icon: Scale, color: 'text-blue-600 bg-blue-50 border-blue-200/60' },
  },
  {
    keywords: ['pharm', 'pharmacy', 'medicine', 'medical', 'mbbs'],
    visual: { icon: Pill, color: 'text-emerald-700 bg-lime-50 border-lime-200/60' },
  },
  {
    keywords: ['civil', 'architecture', 'structural', 'engineering'],
    visual: { icon: Building2, color: 'text-slate-700 bg-slate-100 border-slate-200/60' },
  },
  {
    keywords: ['hardware', 'microprocessor', 'vlsi', 'embedded'],
    visual: { icon: Cpu, color: 'text-sky-700 bg-sky-50 border-sky-200/60' },
  },
  {
    keywords: ['bangla', 'history', 'sociology', 'geography', 'international', 'political'],
    visual: { icon: Globe, color: 'text-orange-600 bg-orange-50 border-orange-200/60' },
  },
];

const DEFAULT_SUBJECT_VISUAL: SubjectVisual = {
  icon: BookOpen,
  color: 'text-violet-600 bg-violet-50 border-violet-200/60',
};

function resolveSubjectVisual(name: string): SubjectVisual {
  const lower = name.toLowerCase();
  for (const rule of SUBJECT_VISUAL_RULES) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return rule.visual;
    }
  }
  return DEFAULT_SUBJECT_VISUAL;
}

export const BrowseUniversityAndLevel: React.FC = () => {
  const [visibleInstitutions, setVisibleInstitutions] = useState(20);
  const { data: institutionsData, isLoading: isInstitutionsLoading } =
    useGetInstitutionsQuery({ popular_only: true, limit: 200 });
  const { data: subjectsData, isLoading: isSubjectsLoading } =
    useGetSubjectsQuery();

  const universities = useMemo(() => {
    return (institutionsData || []).map((inst) => ({
      id: inst.id,
      code: (inst.short_name || inst.slug).toUpperCase(),
      name: inst.short_name ? `${inst.name} (${inst.short_name})` : inst.name,
      color: '#003366',
      logoUrl: resolveMediaUrl(inst.logo_url),
      queryValue: inst.slug || inst.short_name || inst.name,
    }));
  }, [institutionsData]);

  const displayedUniversities = useMemo(
    () => universities.slice(0, visibleInstitutions),
    [universities, visibleInstitutions]
  );
  const remainingCount = Math.max(0, universities.length - displayedUniversities.length);

  const subjects = subjectsData || [];

  return (
    <section className="py-10 sm:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* 1. Browse by University */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-[#003366] tracking-tight">
                Browse by University
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Syllabus-aligned study packs from verified institutions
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

          <div className="flex flex-wrap items-center gap-2.5">
            {isInstitutionsLoading ? (
              Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-10 w-36 rounded-xl bg-slate-100 animate-pulse border border-slate-200/60"
                />
              ))
            ) : displayedUniversities.length > 0 ? (
              displayedUniversities.map((uni) => (
                <UniversityBadge key={uni.id} university={uni} />
              ))
            ) : (
              <span className="text-xs text-slate-400">
                No active institutions configured yet.
              </span>
            )}

            {remainingCount > 0 && (
              <button
                type="button"
                onClick={() => setVisibleInstitutions((c) => c + 20)}
                className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-emerald-50 text-[#003366] text-xs font-bold transition-colors inline-flex items-center justify-center border border-slate-200 cursor-pointer"
              >
                See more (+{Math.min(20, remainingCount)})
              </button>
            )}

            {visibleInstitutions > 20 && (
              <button
                type="button"
                onClick={() => setVisibleInstitutions(20)}
                className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold transition-colors inline-flex items-center justify-center border border-slate-200 cursor-pointer"
              >
                Show less
              </button>
            )}
          </div>
        </div>

        {/* 2. Browse by Subjects */}
        <div className="pt-6 border-t border-slate-100 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-[#003366] tracking-tight">
                Browse by Subjects
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Explore notes across engineering, business, sciences, and more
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

          <div className="flex flex-wrap items-center gap-2.5">
            {isSubjectsLoading ? (
              Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-10 w-32 rounded-xl bg-slate-100 animate-pulse border border-slate-200/60"
                />
              ))
            ) : subjects.length > 0 ? (
              subjects.map((subj) => {
                const { icon: Icon, color } = resolveSubjectVisual(subj.name);
                return (
                  <Link
                    key={subj.id}
                    href={`/resources?subject=${encodeURIComponent(subj.name)}`}
                    className="group flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200/90 hover:border-[#84CC16] hover:shadow-xs transition-all duration-200 cursor-pointer"
                  >
                    <div
                      className={`w-6 h-6 rounded-lg ${color} border flex items-center justify-center shrink-0`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-bold text-slate-800 group-hover:text-[#003366] transition-colors">
                      {subj.name}
                    </span>
                  </Link>
                );
              })
            ) : (
              <span className="text-xs text-slate-400">
                No active subjects configured yet.
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
