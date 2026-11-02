import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Zap, Award, Sparkles, GraduationCap } from 'lucide-react';
import { UNIVERSITIES } from '@/constants/mockData';

export const TrustStatsBanner: React.FC = () => {
  const stats = [
    {
      label: 'Verified Notes & Sheets',
      value: '1,200+',
      icon: ShieldCheck,
      color: 'text-[#8BD81B]',
      bg: 'bg-[#84CC16]/10 border-[#84CC16]/20',
    },
    {
      label: 'Partner Universities',
      value: '10+',
      icon: GraduationCap,
      color: 'text-[#009CD4]',
      bg: 'bg-[#009CD4]/10 border-[#009CD4]/20',
    },
    {
      label: 'Instant Seller Payouts',
      value: '0 Min',
      icon: Zap,
      color: 'text-amber-400',
      bg: 'bg-amber-400/10 border-amber-400/20',
    },
    {
      label: 'Midterm Pass & Ace Rate',
      value: '98%',
      icon: Award,
      color: 'text-emerald-400',
      bg: 'bg-emerald-400/10 border-emerald-400/20',
    },
  ];

  return (
    <section className="w-full bg-[#00172E] border-y border-[#003366] py-8 text-white relative z-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top: 4 Key Metrics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pb-8 border-b border-slate-800">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center gap-3.5 p-3 sm:p-4 rounded-2xl bg-[#001D38] border border-[#003366]/80 shadow-md"
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${stat.bg}`}
                >
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-white font-mono tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400 font-medium line-clamp-1">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom: University Marquee Badges */}
        {/* <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 shrink-0">
            <Sparkles className="w-4 h-4 text-[#8BD81B]" />
            <span>Active Student Lobbies:</span>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2">
            {UNIVERSITIES.slice(0, 8).map((uni) => (
              <Link
                key={uni.code}
                href={`/resources?search=${encodeURIComponent(uni.code)}`}
                className="group flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#001D38] hover:bg-[#002B52] border border-[#003366] hover:border-[#8BD81B]/50 transition-all text-xs cursor-pointer shadow-sm"
              >
                <span className="font-bold text-slate-200 group-hover:text-white">
                  {uni.code}
                </span>
                <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">
                  · {uni.name.split(' ')[0]}
                </span>
              </Link>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
};

