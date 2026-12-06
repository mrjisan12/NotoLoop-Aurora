'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronUp,
  Mail,
  Search,
  X,
} from 'lucide-react';

export interface LegalBullet {
  term?: string;
  text: string;
}

export interface LegalTable {
  headers: string[];
  rows: string[][];
}

export interface LegalSection {
  id: string;
  number: string;
  group: string;
  title: string;
  paragraphs?: string[];
  bullets?: LegalBullet[];
  table?: LegalTable;
  closingParagraphs?: string[];
}

interface LegalDocumentShellProps {
  activeDoc: 'terms' | 'privacy';
  title: string;
  subtitle: string;
  effectiveDate: string;
  lastUpdated?: string;
  operatorLine: string;
  plainEnglishTitle: string;
  plainEnglishPoints: string[];
  searchPlaceholder: string;
  sections: LegalSection[];
}

const EMAIL_SPLIT_REGEX = /(support@notoloop\.com)/g;

function renderFormattedText(text: string): React.ReactNode {
  const parts = text.split(EMAIL_SPLIT_REGEX);
  return parts.map((part, idx) =>
    part === 'support@notoloop.com' ? (
      <a
        key={idx}
        href="mailto:support@notoloop.com"
        className="font-medium text-[#003366] underline decoration-slate-300 underline-offset-4 hover:decoration-[#003366] transition-colors"
      >
        support@notoloop.com
      </a>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export function LegalDocumentShell({
  activeDoc,
  title,
  subtitle,
  effectiveDate,
  lastUpdated,
  operatorLine,
  plainEnglishTitle,
  plainEnglishPoints,
  searchPlaceholder,
  sections,
}: LegalDocumentShellProps) {
  const [query, setQuery] = useState('');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredSections = useMemo(() => {
    if (!normalizedQuery) return sections;
    return sections.filter((sec) => {
      const haystack = [
        sec.number,
        sec.title,
        sec.group,
        ...(sec.paragraphs ?? []),
        ...(sec.closingParagraphs ?? []),
        ...(sec.bullets?.map((b) => `${b.term ?? ''} ${b.text}`) ?? []),
        ...(sec.table?.rows.flat() ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [sections, normalizedQuery]);

  const groupedToc = useMemo(() => {
    const groups: { name: string; items: LegalSection[] }[] = [];
    for (const sec of sections) {
      const existing = groups.find((g) => g.name === sec.group);
      if (existing) {
        existing.items.push(sec);
      } else {
        groups.push({ name: sec.group, items: [sec] });
      }
    }
    return groups;
  }, [sections]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const companionHref =
    activeDoc === 'terms' ? '/privacy-policy' : '/terms-of-service';
  const companionLabel =
    activeDoc === 'terms' ? 'Privacy Policy' : 'Terms of Service';

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Clean White Editorial Header */}
      <header className="bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
          {/* Top Navigation Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#003366] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Notoloop</span>
            </Link>

            <nav
              aria-label="Legal documents"
              className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200/70"
            >
              <Link
                href="/terms-of-service"
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                  activeDoc === 'terms'
                    ? 'bg-white text-[#003366] shadow-2xs'
                    : 'text-slate-600 hover:text-[#003366]'
                }`}
              >
                Terms of Service
              </Link>
              <Link
                href="/privacy-policy"
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                  activeDoc === 'privacy'
                    ? 'bg-white text-[#003366] shadow-2xs'
                    : 'text-slate-600 hover:text-[#003366]'
                }`}
              >
                Privacy Policy
              </Link>
            </nav>
          </div>

          {/* Document Title & Quiet Metadata */}
          <div className="max-w-3xl space-y-3">
            <h1 className="text-3xl sm:text-4xl font-bold text-[#003366] tracking-tight">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {subtitle}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-500">
              <span>
                Effective <strong className="font-semibold text-slate-700">{effectiveDate}</strong>
              </span>
              {lastUpdated && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Updated {lastUpdated}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{operatorLine}</span>
            </div>
          </div>

          {/* Friendly Plain-English Summary */}
          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/90 p-5 sm:p-6 max-w-4xl">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
              <h2 className="text-sm font-bold text-[#003366]">
                {plainEnglishTitle}
              </h2>
              <span className="text-xs text-slate-500">
                Quick overview — full legal terms follow below
              </span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {plainEnglishPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                >
                  <span className="mt-0.5 w-4 h-4 rounded-full bg-[#ECF9D6] text-[#4D7C0F] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      {/* Main Two-Column Reading Area */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Desktop Clean Grouped Sidebar TOC */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2 space-y-6">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-white border border-slate-200 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-[#003366] transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <nav aria-label="Section index" className="space-y-5">
              {groupedToc.map((group) => (
                <div key={group.name} className="space-y-1.5">
                  <p className="px-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {group.name}
                  </p>
                  <ul className="space-y-0.5 border-l border-slate-200 ml-2.5">
                    {group.items.map((sec) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          onClick={() => {
                            if (normalizedQuery) setQuery('');
                          }}
                          className="block pl-3 py-1 text-[13px] text-slate-600 hover:text-[#003366] hover:border-l-2 hover:border-[#84CC16] -ml-px transition-colors leading-snug"
                        >
                          <span className="text-slate-400 mr-1.5 tabular-nums">
                            {sec.number}.
                          </span>
                          {sec.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </aside>

          {/* Right Document Sheet */}
          <div className="lg:col-span-8 space-y-4">
            {/* Mobile Search + Collapsible Contents */}
            <div className="lg:hidden space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-[#003366]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="rounded-xl bg-white border border-slate-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileTocOpen((prev) => !prev)}
                  className="w-full px-4 py-3 flex items-center justify-between text-sm font-semibold text-[#003366]"
                >
                  <span>Jump to a section ({sections.length})</span>
                  {mobileTocOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  )}
                </button>
                {mobileTocOpen && (
                  <div className="border-t border-slate-100 px-4 py-3 max-h-72 overflow-y-auto space-y-4">
                    {groupedToc.map((group) => (
                      <div key={group.name} className="space-y-1">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          {group.name}
                        </p>
                        <ul className="space-y-1">
                          {group.items.map((sec) => (
                            <li key={sec.id}>
                              <a
                                href={`#${sec.id}`}
                                onClick={() => {
                                  setMobileTocOpen(false);
                                  if (normalizedQuery) setQuery('');
                                }}
                                className="block py-1 text-sm text-slate-600 hover:text-[#003366]"
                              >
                                <span className="text-slate-400 mr-1.5">
                                  {sec.number}.
                                </span>
                                {sec.title}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Active Search Filter Notice */}
            {normalizedQuery && (
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-600">
                <span>
                  Showing <strong className="text-[#003366]">{filteredSections.length}</strong>{' '}
                  {filteredSections.length === 1 ? 'section' : 'sections'} matching &ldquo;{query.trim()}&rdquo;
                </span>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="font-semibold text-[#003366] hover:underline"
                >
                  Show all
                </button>
              </div>
            )}

            {/* Unified Clean Document Paper */}
            {filteredSections.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
                <p className="text-base font-semibold text-[#003366]">
                  No sections matched &ldquo;{query.trim()}&rdquo;
                </p>
                <p className="text-sm text-slate-500">
                  Try another keyword like refund, account, payout, minor, or AI.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="inline-flex items-center px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm font-semibold text-[#003366] transition-colors"
                >
                  Reset search
                </button>
              </div>
            ) : (
              <article className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs divide-y divide-slate-100">
                {filteredSections.map((sec) => (
                  <section
                    key={sec.id}
                    id={sec.id}
                    className="scroll-mt-24 p-6 sm:p-8 lg:px-10 space-y-4"
                  >
                    <h2 className="text-lg sm:text-xl font-bold text-[#003366] tracking-tight">
                      <span className="text-slate-400 font-semibold mr-2 tabular-nums">
                        {sec.number}.
                      </span>
                      {sec.title}
                    </h2>

                    {sec.paragraphs?.map((para, idx) => (
                      <p
                        key={idx}
                        className="text-sm sm:text-[15px] text-slate-700 leading-7"
                      >
                        {renderFormattedText(para)}
                      </p>
                    ))}

                    {sec.bullets && (
                      <ul className="space-y-2.5 list-disc pl-5 text-sm sm:text-[15px] text-slate-700 leading-7 marker:text-slate-400">
                        {sec.bullets.map((b, idx) => (
                          <li key={idx}>
                            {b.term && (
                              <strong className="font-semibold text-slate-900">
                                {b.term}{' '}
                              </strong>
                            )}
                            {renderFormattedText(b.text)}
                          </li>
                        ))}
                      </ul>
                    )}

                    {sec.table && (
                      <div className="overflow-x-auto pt-1">
                        <table className="w-full text-left text-xs sm:text-[13px] border-collapse border border-slate-200 rounded-xl overflow-hidden">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-[#003366]">
                              {sec.table.headers.map((header) => (
                                <th
                                  key={header}
                                  className="px-4 py-3 font-semibold align-top"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200">
                            {sec.table.rows.map((row, rowIdx) => (
                              <tr
                                key={rowIdx}
                                className="bg-white hover:bg-slate-50/50 transition-colors align-top"
                              >
                                {row.map((cell, cellIdx) => (
                                  <td
                                    key={cellIdx}
                                    className={`px-4 py-3 leading-relaxed ${
                                      cellIdx === 0
                                        ? 'font-semibold text-slate-900 min-w-[140px]'
                                        : 'text-slate-600 min-w-[180px]'
                                    }`}
                                  >
                                    {renderFormattedText(cell)}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {sec.closingParagraphs?.map((para, idx) => (
                      <p
                        key={`closing-${idx}`}
                        className="text-sm sm:text-[15px] text-slate-700 leading-7"
                      >
                        {renderFormattedText(para)}
                      </p>
                    ))}
                  </section>
                ))}
              </article>
            )}

            {/* Calm Bottom Help & Navigation Strip */}
            <div className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#003366]">
                  Have a question about these policies?
                </p>
                <p className="text-xs sm:text-sm text-slate-500">
                  Reach Dynabizz Technologies at{' '}
                  <a
                    href="mailto:support@notoloop.com"
                    className="font-medium text-[#003366] underline underline-offset-2"
                  >
                    support@notoloop.com
                  </a>{' '}
                  or via our{' '}
                  <Link
                    href="/contact"
                    className="font-medium text-[#003366] underline underline-offset-2"
                  >
                    Contact Support
                  </Link>{' '}
                  page.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span>Back to top</span>
                </button>
                <Link
                  href={companionHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-semibold transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#8BD81B]" />
                  <span>Read {companionLabel}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
