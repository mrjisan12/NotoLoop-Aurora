import React from 'react';
import Link from 'next/link';
import { UniversityInfo } from '@/types';

interface UniversityBadgeProps {
  university: UniversityInfo;
  interactive?: boolean;
}

export const UniversityBadge: React.FC<UniversityBadgeProps> = ({
  university,
  interactive = true,
}) => {
  const content = (
    <div className="group flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200/90 hover:border-purple-300 hover:shadow-sm transition-all duration-200 cursor-pointer">
      <div className="w-6 h-6 rounded-lg bg-purple-50 text-purple-700 font-bold text-[10px] flex items-center justify-center shrink-0">
        {university.code.slice(0, 2)}
      </div>
      <span className="text-xs font-bold text-slate-800 group-hover:text-purple-600 transition-colors">
        {university.code}
      </span>
    </div>
  );

  if (interactive) {
    return (
      <Link href={`/resources?university=${university.code}`} className="block">
        {content}
      </Link>
    );
  }

  return content;
};
