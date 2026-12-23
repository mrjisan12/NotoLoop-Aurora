'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Star,
  Users,
  BookOpen,
  UserPlus,
  Check,
  CheckCircle2,
  Share2,
  Sparkles,
  GraduationCap,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { ProfileIncompleteModal } from '@/components/shared/ProfileIncompleteModal';
import { getProfileCompletion } from '@/lib/profileCompletion';
import {
  useFollowStoreMutation,
  useUnfollowStoreMutation,
} from '@/store/api/endpoints';
import { StudentStore } from '@/types';

interface StoreBannerHeaderProps {
  store: StudentStore;
  initialFollowing?: boolean;
}

export const StoreBannerHeader: React.FC<StoreBannerHeaderProps> = ({
  store,
  initialFollowing = false,
}) => {
  const { isLoggedIn, user } = useAuth();
  const [followStore] = useFollowStoreMutation();
  const [unfollowStore] = useUnfollowStoreMutation();
  const [isFollowing, setIsFollowing] = useState(initialFollowing);
  const [followersCount, setFollowersCount] = useState(store.followersCount ?? 0);
  const [copiedShare, setCopiedShare] = useState(false);
  const [profileGateOpen, setProfileGateOpen] = useState(false);

  const toggleFollow = async () => {
    if (!isLoggedIn) return;
    if (!getProfileCompletion(user).isComplete) {
      setProfileGateOpen(true);
      return;
    }
    const next = !isFollowing;
    setIsFollowing(next);
    setFollowersCount((prev) => prev + (next ? 1 : -1));
    try {
      const res = next
        ? await followStore(store.username).unwrap()
        : await unfollowStore(store.username).unwrap();
      setIsFollowing(res.data.is_following);
      setFollowersCount(res.data.followers_count);
    } catch {
      // Revert optimistic update on error
      setIsFollowing(!next);
      setFollowersCount((prev) => prev + (next ? -1 : 1));
    }
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden transition-all">
      {/* Light Modern Aesthetic Banner Cover */}
      <div className="relative h-44 sm:h-56 w-full bg-gradient-to-r from-slate-100 via-sky-50/70 to-emerald-50/60 overflow-hidden border-b border-slate-200/80">
        {/* Subtle geometric pattern overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#003366_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.05]" />

        {/* Optional creator banner image blended subtly as a soft watermark */}
        {store.bannerUrl && (
          <Image
            src={store.bannerUrl}
            alt={store.storeName}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-15 mix-blend-multiply"
          />
        )}

        {/* Ambient brand color glows (Cyan & Lemon) */}
        <div className="absolute top-0 right-10 w-72 h-72 bg-[#009CD4]/10 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-[#84CC16]/10 rounded-full blur-[80px] pointer-events-none" />

        {/* Tagline Badge on Top/Right of Banner */}
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2">


          <button
            onClick={handleShare}
            className="p-2 sm:px-3 sm:py-1.5 rounded-full bg-white/95 hover:bg-white backdrop-blur-md border border-slate-200 text-xs font-bold text-[#003366] shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
            title="Share Store Profile"
          >
            <Share2 className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden sm:inline">
              {copiedShare ? 'Copied Link!' : 'Share'}
            </span>
          </button>
        </div>
      </div>

      {/* Main Profile Info Row */}
      <div className="px-4 sm:px-8 pb-6 sm:pb-8 relative">
        {/* Overlapping Avatar and Action Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 sm:-mt-18 mb-4">
          {/* Overlapping Profile Avatar */}
          <div className="relative w-24 h-24 sm:w-36 sm:h-36 rounded-full border-4 border-white shadow-md overflow-hidden bg-slate-100 shrink-0 flex items-center justify-center">
            {store.avatarUrl ? (
              <Image
                src={store.avatarUrl}
                alt={store.storeName}
                fill
                priority
                sizes="(max-width: 768px) 96px, 144px"
                className="object-cover"
              />
            ) : (
              <span className="text-3xl sm:text-5xl font-black text-[#003366]">
                {(store.storeName || store.ownerName || 'N').slice(0, 1).toUpperCase()}
              </span>
            )}
          </div>

          {/* Action Buttons: High-Contrast Follow & Message in Logo Colors */}
          <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto pt-1 sm:pt-0">
            {/* Follow Button: Logo Deep Navy Blue */}
            <button
              onClick={toggleFollow}
              className={`flex-1 sm:flex-initial justify-center px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-sm active:scale-[0.98] ${isFollowing
                ? 'bg-slate-100 hover:bg-slate-200 text-[#003366] border border-slate-200'
                : 'bg-[#003366] hover:bg-[#002244] text-white border border-[#8BD81B]/50'
                }`}
            >
              {isFollowing ? (
                <>
                  <Check className="w-4 h-4 text-[#22C55E]" />
                  <span>Following</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4 text-[#8BD81B]" />
                  <span>+ Follow</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Store Title, Institution, and Bio */}
        <div className="space-y-3 max-w-3xl pt-1">
          <div>
            {/* Store Name with Facebook-Style Verified Checkmark Tick beside the Name */}
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-black text-[#003366] tracking-tight flex items-center gap-2">
                <span>{store.storeName}</span>

                {/* Lime Verified Badge right next to the name */}
                {store.isVerified && (
                  <span
                    title="Verified Notoloop Creator"
                    className="inline-flex items-center"
                  >
                    <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#84CC16] shrink-0" />
                  </span>
                )}
              </h1>

              <span className="text-xs font-mono font-medium text-slate-400">
                @{store.username}
              </span>
            </div>

            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-100 text-[#003366] text-xs font-bold border border-slate-200">
                <GraduationCap className="w-3.5 h-3.5 text-[#009CD4]" />
                {store.university}
              </span>
              <span className="text-slate-300 text-xs">•</span>
              <span className="text-xs sm:text-sm font-bold text-[#003366]/80">
                {store.department}
              </span>
              <span className="text-slate-300 text-xs">•</span>
              <span className="text-xs sm:text-sm font-medium text-slate-500">
                {store.yearLevel}
              </span>
            </div>
          </div>

          {/* Bio */}
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
            {store.bio}
          </p>

          {/* Minimalist Stats Row in Logo Navy Blue Typography */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-6 pt-3 border-t border-slate-100 text-xs sm:text-sm">
            {/* Rating */}
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-bold text-[#003366]">{store.rating}</span>
              <span className="text-slate-500 font-normal">
                ({store.reviewCount} reviews)
              </span>
            </div>

            <span className="hidden sm:inline text-slate-200">•</span>

            {/* Sales */}
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[#003366]">{store.salesCount}</span>
              <span className="text-slate-500 font-normal">
                sales completed
              </span>
            </div>

            <span className="hidden sm:inline text-slate-200">•</span>

            {/* Resources */}
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#009CD4]" />
              <span className="font-bold text-[#003366]">{store.resourcesCount}</span>
              <span className="text-slate-500 font-normal">
                notes &amp; guides
              </span>
            </div>

            <span className="hidden sm:inline text-slate-200">•</span>

            {/* Followers */}
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#84CC16]" />
              <span className="font-bold text-[#003366]">{followersCount}</span>
              <span className="text-slate-500 font-normal">
                followers
              </span>
            </div>
          </div>
        </div>
      </div>
      <ProfileIncompleteModal
        open={profileGateOpen}
        onClose={() => setProfileGateOpen(false)}
        actionLabel="follow student stores"
      />
    </div>
  );
};
