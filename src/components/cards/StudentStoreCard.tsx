import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, CheckCircle, ArrowRight } from 'lucide-react';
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
      className={`group relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-purple-300 transition-all duration-200 ${className}`}
    >
      {/* Top Profile Info */}
      <div className="flex items-start gap-3">
        {/* Avatar with subtle glow/border */}
        <div className="relative shrink-0">
          <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200/90 shadow-sm">
            <Image
              src={store.avatarUrl}
              alt={store.storeName}
              width={48}
              height={48}
              className="w-full h-full object-cover"
            />
          </div>
          {store.isVerified && (
            <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
              <CheckCircle className="w-3.5 h-3.5 text-purple-600 fill-purple-100" />
            </div>
          )}
        </div>

        {/* Text details */}
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-bold text-slate-900 truncate group-hover:text-purple-600 transition-colors">
            {store.storeName}
          </h4>
          <p className="text-xs text-slate-400 font-medium truncate mt-0.5">
            {store.university} · {store.department} · {store.yearLevel}
          </p>

          <div className="flex items-center gap-1.5 mt-1 text-xs">
            <div className="flex items-center gap-1 font-semibold text-slate-700">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{store.rating}</span>
            </div>
            <span className="text-slate-400">({store.salesCount} sales)</span>
          </div>
        </div>
      </div>

      {/* Bottom Action Button (exact match to 2nd image) */}
      <div className="mt-4 pt-1">
        <Link
          href={`/stores/${store.username}`}
          className="w-full py-1.5 px-3 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
        >
          <span>View Store</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};
