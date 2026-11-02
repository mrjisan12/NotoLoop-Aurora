import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Edit, CheckCircle, ExternalLink, Star } from 'lucide-react';
import { CURRENT_USER } from '@/constants/mockData';

export const StoreOverviewBanner: React.FC = () => {
  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-[#13112c] border border-slate-200/90 dark:border-purple-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-purple-500/40 shrink-0">
          <Image
            src={CURRENT_USER.avatarUrl}
            alt={CURRENT_USER.name}
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {CURRENT_USER.storeName}
            </h1>
            <CheckCircle className="w-5 h-5 text-purple-600 fill-purple-100" />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {CURRENT_USER.university} • {CURRENT_USER.department} • {CURRENT_USER.yearLevel}
          </p>
          <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-1 font-bold text-amber-500">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              {CURRENT_USER.rating} Seller Rating
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-purple-600 dark:text-purple-400 font-semibold">
              Conversion Rate: {CURRENT_USER.conversionRate}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <Link
          href={`/stores/${CURRENT_USER.username}`}
          className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-purple-500 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 transition-colors"
        >
          <span>View Public Store</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
        <Link
          href="/stores/create"
          className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
        >
          <Edit className="w-3.5 h-3.5" />
          <span>Edit Store</span>
        </Link>
      </div>
    </div>
  );
};

