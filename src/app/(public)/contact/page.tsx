import React from 'react';
import { Metadata } from 'next';
import { Mail, Clock, MapPin, Sparkles, MessageSquareHeart } from 'lucide-react';
import { ContactFormClient } from './_components/ContactFormClient';

export const metadata: Metadata = {
  title: 'Contact Us | Notoloop',
  description:
    'Get in touch with the Notoloop team for student support, note creator inquiries, or partnership questions.',
};

const CONTACT_INFO_CARDS = [
  {
    title: 'Email Support',
    value: 'support@notoloop.com',
    subtitle: 'We typically reply within 24 hours',
    href: 'mailto:support@notoloop.com',
    icon: Mail,
    iconBg: 'bg-emerald-50 text-[#84CC16]',
  },
  {
    title: 'Support Hours',
    value: 'Sat – Thu, 10 AM – 8 PM',
    subtitle: 'Bangladesh Standard Time (BST)',
    icon: Clock,
    iconBg: 'bg-sky-50 text-[#009CD4]',
  },
  {
    title: 'Location & Campuses',
    value: 'Dhaka, Bangladesh',
    subtitle: 'Serving NSU, BRACU, IUB, AIUB, DU & more',
    icon: MapPin,
    iconBg: 'bg-lime-50 text-[#65A30D]',
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Section: Initial Info */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-[#8BD81B]/20 text-[#166534] border border-[#8BD81B]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#84CC16]" />
              <span>Notoloop Student Support</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-[#003366] tracking-tight">
              Contact Us
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Have a question about lecture notes, selling on your Student Store,
              payments, or NotoAITutor? Reach out using our info below or send us
              your query directly.
            </p>
          </div>

          {/* Initial Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {CONTACT_INFO_CARDS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs hover:border-[#84CC16] hover:shadow-md transition-all flex flex-col gap-3"
                >
                  <div
                    className={`w-10 h-10 rounded-xl ${item.iconBg} flex items-center justify-center shrink-0`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {item.title}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="block text-sm font-extrabold text-[#003366] hover:text-[#009CD4] transition-colors break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-extrabold text-[#003366]">
                        {item.value}
                      </p>
                    )}
                    <p className="text-xs text-slate-500">{item.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Section: Contact Form */}
        <section className="rounded-3xl bg-white border border-slate-200/90 shadow-lg p-6 sm:p-8 md:p-10">
          <div className="flex items-start gap-3 pb-6 mb-6 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-[#003366] text-[#8BD81B] flex items-center justify-center shrink-0">
              <MessageSquareHeart className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#003366]">
                Send Us a Query
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Fill out the form below and our support team will respond as soon as possible.
              </p>
            </div>
          </div>

          <ContactFormClient />
        </section>
      </div>
    </div>
  );
}

