'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface UniversityBadgeProps {
  university: {
    code: string;
    name: string;
    logoUrl?: string | null;
    queryValue?: string;
  };
  interactive?: boolean;
}

export const UniversityBadge: React.FC<UniversityBadgeProps> = ({
  university,
  interactive = true,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const displayLabel = university.name || university.code;
  const monogram = (university.code || university.name).slice(0, 2).toUpperCase();
  const queryParam = university.queryValue || university.code;
  const showLogo = Boolean(university.logoUrl) && !imgFailed;

  const content = (
    <div className="group flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200/90 hover:border-[#84CC16] hover:shadow-sm transition-all duration-200 cursor-pointer">
      {showLogo ? (
        <img
          src={university.logoUrl!}
          alt={displayLabel}
          width={24}
          height={24}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-6 h-6 rounded-lg object-contain bg-white border border-slate-100 shrink-0"
        />
      ) : (
        <div className="w-6 h-6 rounded-lg bg-emerald-50 text-[#84CC16] font-black text-[10px] flex items-center justify-center shrink-0">
          {monogram}
        </div>
      )}
      <span className="text-xs font-bold text-slate-800 group-hover:text-[#003366] transition-colors">
        {displayLabel}
      </span>
    </div>
  );

  if (interactive) {
    return (
      <Link href={`/resources?university=${encodeURIComponent(queryParam)}`} className="block">
        {content}
      </Link>
    );
  }

  return content;
};
