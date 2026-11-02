'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  CheckCircle,
  Star,
  Users,
  BookOpen,
  MessageCircle,
  UserPlus,
  Check,
  Share2,
} from 'lucide-react';
import { StudentStore } from '@/types';
import { Button } from '@/components/ui/Button';

interface StoreBannerHeaderProps {
  store: StudentStore;
}

export const StoreBannerHeader: React.FC<StoreBannerHeaderProps> = ({ store }) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(store.followersCount);

  const toggleFollow = () => {
    if (isFollowing) {
      setIsFollowing(false);
      setFollowersCount((prev) => prev - 1);
    } else {
      setIsFollowing(true);
      setFollowersCount((prev) => prev + 1);
    }
  };

  return (
    <div className="w-full bg-white dark:bg-[#13112c] rounded-3xl border border-slate-200/90 dark:border-purple-900/30 overflow-hidden shadow-sm">
      {/* Banner Cover with Tagline */}
      <div className="relative h-44 sm:h-56 w-full bg-gradient-to-r from-purple-800 via-indigo-900 to-[#0D0B21] overflow-hidden">
        <Image
          src={store.bannerUrl}
          alt={store.storeName}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-50 mix-blend-overlay"
        />
        {/* Subtle Banner Overlay Tagline */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
        <div className="absolute bottom-4 right-6 hidden sm:block text-right">
          <p className="text-xl sm:text-2xl font-black text-white/90 drop-shadow-md tracking-tight italic font-serif">
            &ldquo;{store.tagline || 'Good Notes, Better Grades'}&rdquo;
          </p>
          <span className="text-xs text-purple-200 font-mono">
            @{store.username} • Verified Student Seller
          </span>
        </div>
      </div>

      {/* Main Profile Info Row */}
      <div className="px-6 sm:px-8 pb-6 sm:pb-8 relative">
        {/* Overlapping Avatar and Actions */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-16 sm:-mt-20 mb-4">
          {/* Overlapping Avatar */}
          <div className="flex items-end gap-4">
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full border-4 border-white dark:border-[#13112c] shadow-2xl overflow-hidden bg-white shrink-0">
              <Image
                src={store.avatarUrl}
                alt={store.storeName}
                fill
                sizes="(max-width: 768px) 112px, 144px"
                className="object-cover"
              />
            </div>
            {store.isVerified && (
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold border border-purple-200 mb-2">
                <CheckCircle className="w-3.5 h-3.5 fill-purple-600 text-white" />
                <span>Verified NotoLoop Creator</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5 self-start sm:self-end">
            <Button
              variant={isFollowing ? 'secondary' : 'primary'}
              size="md"
              onClick={toggleFollow}
              className="gap-2"
            >
              {isFollowing ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Following</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>+ Follow</span>
                </>
              )}
            </Button>

            <Button
              variant="outline"
              size="md"
              onClick={() => alert(`Direct message sent to @${store.username}`)}
              className="gap-1.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Message</span>
            </Button>
          </div>
        </div>

        {/* Title, Dept & Bio */}
        <div className="space-y-3 max-w-3xl">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {store.storeName}
              </h1>
              {store.isVerified && (
                <CheckCircle className="w-5 h-5 text-purple-600 fill-purple-100 dark:fill-purple-950 sm:hidden" />
              )}
            </div>
            <p className="text-sm font-semibold text-purple-600 dark:text-purple-400 mt-0.5">
              {store.university} • {store.department} • {store.yearLevel}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {store.bio}
          </p>

          {/* Numerical Stats Row */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2 text-xs sm:text-sm">
            <div className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-extrabold">{store.rating}</span>
              <span className="text-slate-400 font-normal">
                ({store.reviewCount} reviews)
              </span>
            </div>

            <span className="text-slate-300 dark:text-slate-700">•</span>

            <div className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
              <span className="font-extrabold">{store.salesCount}</span>
              <span className="text-slate-500 dark:text-slate-400 font-normal">
                sales completed
              </span>
            </div>

            <span className="text-slate-300 dark:text-slate-700">•</span>

            <div className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
              <BookOpen className="w-4 h-4 text-purple-500" />
              <span className="font-extrabold">{store.resourcesCount}</span>
              <span className="text-slate-500 dark:text-slate-400 font-normal">
                resources
              </span>
            </div>

            <span className="text-slate-300 dark:text-slate-700">•</span>

            <div className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
              <Users className="w-4 h-4 text-indigo-500" />
              <span className="font-extrabold">
                {followersCount.toLocaleString('en-US')}
              </span>
              <span className="text-slate-500 dark:text-slate-400 font-normal">
                followers
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

