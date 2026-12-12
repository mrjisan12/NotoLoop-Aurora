import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, CheckCircle2, ArrowRight } from 'lucide-react';
import { StudentStore } from '@/types';

interface StudentStoreCardProps {
  store: StudentStore;
  className?: string;
}

export const StudentStoreCard: React.FC<StudentStoreCardProps> = ({
  store,
  className = '',
}) => {
  return (
    <div
      className={`group relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md hover:border-[#84CC16] transition-all duration-200 ${className}`}
    >
      {/* Top Profile Info */}
      <div className="flex items-start gap-3">
        {/* Avatar with subtle glow/border */}
        <div className="relative shrink-0">
          <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200/90 shadow-xs bg-slate-100 flex items-center justify-center">
            {store.avatarUrl ? (
              <Image
                src={store.avatarUrl}
                alt={store.storeName}
                width={48}
                height={48}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-base font-black text-[#003366]">
                {(store.storeName || store.ownerName || 'N').slice(0, 1).toUpperCase()}
              </span>
            )}
          </div>
        </div>

        {/* Text details */}
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-black text-[#003366] truncate group-hover:text-[#009CD4] transition-colors flex items-center gap-1">
            <span className="truncate">{store.storeName}</span>
            {store.isVerified && (
              <span title="Verified Creator" className="inline-flex shrink-0">
                <CheckCircle2 className="w-4 h-4 text-[#84CC16]" />
              </span>
            )}
          </h4>
          <p className="text-xs text-slate-500 font-medium truncate mt-0.5">
            {store.university} · {store.department} · {store.yearLevel}
          </p>

          <div className="flex items-center gap-1.5 mt-1 text-xs">
            <div className="flex items-center gap-1 font-bold text-[#003366]">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{store.rating}</span>
            </div>
            <span className="text-slate-400">({store.salesCount} sales)</span>
          </div>
        </div>
      </div>

      {/* Bottom Action Button */}
      <div className="mt-4 pt-1">
        <Link
          href={`/stores/${store.username}`}
          className="w-full py-1.5 px-3 rounded-xl bg-slate-50 hover:bg-[#8BD81B]/20 text-[#003366] text-xs font-bold flex items-center justify-center gap-1 transition-colors border border-slate-200/80 hover:border-[#8BD81B]/50"
        >
          <span>View Store</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#84CC16]" />
        </Link>
      </div>
    </div>
  );
};
