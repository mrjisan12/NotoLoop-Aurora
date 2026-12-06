'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { HelpCircle, ChevronDown, ArrowRight, Sparkles } from 'lucide-react';

interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

const TOP_FAQS: FaqItem[] = [
  {
    id: 'NL-ACC-001',
    category: 'Getting Started',
    question: 'What is Notoloop?',
    answer:
      'Notoloop is a student-focused learning platform where you can discover, upload, share, and access study resources. It is designed to help students learn together and make better use of academic notes, with AI-powered study assistance as part of the learning experience.',
  },
  {
    id: 'NL-ACC-002',
    category: 'Eligibility',
    question: 'Who can use Notoloop?',
    answer:
      'Notoloop is designed for learners across different study levels, including O-Level, A-Level, college, and university students. Choose the study level and institution that best describe you when creating your account.',
  },
  {
    id: 'NL-ACC-003',
    category: 'Account Setup',
    question: 'How do I create and verify an account?',
    answer:
      'Click Sign-Up Free, complete the requested details (full name, username, email, phone number, study level, institution, referral code, and password), and enter the 6-digit OTP sent to your email. Use an email address you can access since activation requires email verification.',
  },
  {
    id: 'NL-NOTE-002',
    category: 'Finding Notes',
    question: 'How do I find notes for my topic or university?',
    answer:
      'Open the Explore Notes marketplace or use the search bar to enter a subject, course code, or topic keyword. You can refine results using filters such as university/institution, study level, note type, or price.',
  },
  {
    id: 'NL-NOTE-006',
    category: 'Previews & Pricing',
    question: 'Are all notes free, and can I preview a note before buying?',
    answer:
      'Listings may be free or paid depending on the contributor and marketplace settings—always check the displayed price before proceeding. When preview is enabled on a listing, check the note page preview details carefully before downloading or purchasing.',
  },
  {
    id: 'NL-UP-001',
    category: 'Selling Notes',
    question: 'How can I upload and sell my notes on Notoloop?',
    answer:
      'Sign in, complete your Profile & Store setup, and open Upload Notes to submit your PDF with a clear title, course details, study level, institution, description, and note type. Approved sellers follow Notoloop marketplace terms for pricing, reviews, and payouts.',
  },
  {
    id: 'NL-UP-004',
    category: 'Content Rules',
    question: "Can I upload someone else's notes or copyrighted books?",
    answer:
      'No. Only upload content that you created yourself or have explicit permission or legal rights to distribute. Do not upload or sell copyrighted textbooks, paid course materials, lecture slides, or another student’s work without authorization.',
  },
  {
    id: 'NL-PAY-001',
    category: 'Payments & Safety',
    question: 'How do I purchase a paid note, and is paying safe?',
    answer:
      'Open the listing, review its description and price, then select Purchase or Checkout inside the official Notoloop website. Always transact inside the official checkout flow and never share your password, OTP, PIN, or full payment details with anyone.',
  },
  {
    id: 'NL-UP-010',
    category: 'Withdrawals',
    question: 'When will I receive money from note sales?',
    answer:
      'Payouts depend on verification status, payment-provider settlement, and Notoloop’s published Withdrawal Policy (including the BDT 100 minimum balance, 15-day credit maturity period, and 48–72 hour processing window). You can track every stage and view transaction invoice proofs directly in your Withdraw dashboard.',
  },
  {
    id: 'NL-PAY-003',
    category: 'Order Help',
    question: 'My payment was deducted, but the note is still locked. What should I do?',
    answer:
      'Do not pay again immediately. Check your purchase history and refresh the note page. If access is still missing, contact our support team through Contact Support with your transaction reference, amount, and approximate time—never share full card details, passwords, or OTPs.',
  },
];

export const LandingFaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="py-12 sm:py-16 bg-slate-50/80 border-t border-slate-200/80"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200 shadow-2xs text-xs font-extrabold text-[#003366]">
            <HelpCircle className="w-3.5 h-3.5 text-[#84CC16]" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#0B1B3D] tracking-tight">
            Everything You Need to Know About Notoloop
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Quick answers on creating an account, finding verified campus notes, selling your study guides, and receiving payouts.
          </p>
        </div>

        {/* Interactive FAQ Accordion List */}
        <div className="grid grid-cols-1 gap-3">
          {TOP_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border bg-white transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#003366]/40 shadow-md ring-1 ring-[#84CC16]/30'
                    : 'border-slate-200/90 hover:border-slate-300 shadow-2xs'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-4 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer group"
                >
                  <div className="flex items-start sm:items-center gap-3 min-w-0">
                    <span className="w-7 h-7 rounded-xl bg-slate-100 group-hover:bg-[#003366] text-[#003366] group-hover:text-white text-xs font-black flex items-center justify-center shrink-0 transition-colors">
                      {idx + 1}
                    </span>
                    <div className="min-w-0 space-y-1 sm:space-y-0 sm:flex sm:items-center sm:gap-2.5">
                      <span className="inline-block px-2 py-0.5 rounded-md bg-lime-50 text-lime-800 border border-lime-200 text-[10px] font-extrabold shrink-0">
                        {item.category}
                      </span>
                      <h3 className="text-xs sm:text-sm font-extrabold text-[#0B1B3D] group-hover:text-[#003366] transition-colors">
                        {item.question}
                      </h3>
                    </div>
                  </div>

                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'rotate-180 text-[#003366]'
                        : 'text-slate-400 group-hover:text-[#003366]'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-6 pb-4 pt-0 pl-14 sm:pl-16">
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Support Callout */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#003366] via-[#0B1B3D] to-[#002244] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-[#8BD81B]" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-black text-white">
                Still have questions about Notoloop?
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                Reach out to our student support team anytime — never share your password or OTP.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#A3E635] via-[#84CC16] to-[#65A30D] hover:from-[#BEF264] hover:via-[#84CC16] hover:to-[#4D7C0F] text-[#0B1B3D] text-xs font-extrabold whitespace-nowrap shadow-sm transition-all shrink-0"
          >
            <span>Contact Support</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
