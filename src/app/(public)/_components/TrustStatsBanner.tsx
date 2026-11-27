import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Zap, Award, Sparkles, GraduationCap } from 'lucide-react';
import { UNIVERSITIES } from '@/constants/mockData';

export const TrustStatsBanner: React.FC = () => {
  const stats = [
    {
      label: 'Verified Notes and Resources',
      value: '1,200+',
      icon: ShieldCheck,
      color: 'text-[#8BD81B]',
      bg: 'bg-[#84CC16]/10 border-[#84CC16]/20',
    },
    {
      label: 'No of Students',
      value: '10+',
      icon: Zap,
      color: 'text-[#009CD4]',
      bg: 'bg-[#009CD4]/10 border-[#009CD4]/20',
    },
    {
      label: 'No of Institutions',
      value: '30+',
      icon: GraduationCap,
      color: 'text-amber-400',
      bg: 'bg-amber-400/10 border-amber-400/20',
    },
    {
      label: 'Satisfaction Rate',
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
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pb-8 border-b border-slate-800">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center gap-2.5 sm:gap-3.5 p-3 sm:p-4 rounded-2xl bg-[#001D38] border border-[#003366]/80 shadow-md min-w-0"
              >
                <div
                  className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 border ${stat.bg}`}
                >
                  <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${stat.color}`} />
                </div>
                <div className="min-w-0">
                  <div className="text-lg sm:text-2xl font-black text-white font-mono tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-400 font-medium leading-snug line-clamp-2">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>


      </div>
    </section>
  );
};

