'use client';

import React, { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  Check,
  Lock,
  MessageSquare,
  Pencil,
  Send,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { DEFAULT_AVATAR_URL } from '@/lib/defaultAvatar';
import { ProfileIncompleteModal } from '@/components/shared/ProfileIncompleteModal';
import { ReviewsBoardSkeleton } from '@/components/shared/Skeletons';
import { getProfileCompletion } from '@/lib/profileCompletion';
import { resolveMediaUrl } from '@/lib/apiConfig';

export interface ReviewEntry {
  id: string;
  authorId: string;
  authorName: string;
  authorEmail: string;
  authorAvatar?: string;
  authorUniversity: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt?: string;
}

const REVIEWS_EVENT = 'notoloop-reviews-updated';
const STORAGE_PREFIX = 'notoloop_reviews_v1_';

const snapshotCache = new Map<string, ReviewEntry[]>();

function readReviewsFromStorage(
  storageKey: string,
  seeded: ReviewEntry[]
): ReviewEntry[] {
  if (typeof window === 'undefined') {
    return seeded;
  }

  const cached = snapshotCache.get(storageKey);
  if (cached) {
    return cached;
  }

  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${storageKey}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        snapshotCache.set(storageKey, parsed);
        return parsed;
      }
    }
  } catch {
    // Fallback to seeded demo reviews
  }

  snapshotCache.set(storageKey, seeded);
  return seeded;
}

function writeReviewsToStorage(storageKey: string, nextReviews: ReviewEntry[]) {
  snapshotCache.set(storageKey, nextReviews);
  try {
    window.localStorage.setItem(
      `${STORAGE_PREFIX}${storageKey}`,
      JSON.stringify(nextReviews)
    );
  } catch {
    // Ignore storage quota errors
  }
  window.dispatchEvent(
    new CustomEvent(REVIEWS_EVENT, { detail: { storageKey } })
  );
}

function subscribeReviews(callback: () => void) {
  const onUpdate = () => callback();
  window.addEventListener(REVIEWS_EVENT, onUpdate);
  window.addEventListener('storage', onUpdate);
  return () => {
    window.removeEventListener(REVIEWS_EVENT, onUpdate);
    window.removeEventListener('storage', onUpdate);
  };
}

export function useReviewsList(storageKey: string, seeded: ReviewEntry[]) {
  return useSyncExternalStore(
    subscribeReviews,
    () => readReviewsFromStorage(storageKey, seeded),
    () => seeded
  );
}

function formatTodayLabel(): string {
  return new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

interface ReviewsBoardProps {
  storageKey: string;
  seededReviews: ReviewEntry[];
  liveReviews?: ReviewEntry[];
  isLoading?: boolean;
  onCreateReview?: (rating: number, comment: string) => Promise<void>;
  onUpdateReview?: (reviewId: string, rating: number, comment: string) => Promise<void>;
  onDeleteReview?: (reviewId: string) => Promise<void>;
  fallbackRating: number;
  title: string;
  subtitle: React.ReactNode;
  composerPlaceholder: string;
  submitLabel?: string;
  minLengthError?: string;
  signInTitle: string;
  signInSubtitle: string;
  redirectPath: string;
  emptyTitle: string;
  emptySubtitle: string;
  withTopDivider?: boolean;
  containerId?: string;
}

export const ReviewsBoard: React.FC<ReviewsBoardProps> = ({
  storageKey,
  seededReviews,
  liveReviews,
  isLoading = false,
  onCreateReview,
  onUpdateReview,
  onDeleteReview,
  fallbackRating,
  title,
  subtitle,
  composerPlaceholder,
  submitLabel = 'Post Review',
  minLengthError = 'Please write a short comment (at least 4 characters).',
  signInTitle,
  signInSubtitle,
  redirectPath,
  emptyTitle,
  emptySubtitle,
  withTopDivider = false,
  containerId,
}) => {
  const { user, isLoggedIn } = useAuth();
  const localReviews = useReviewsList(storageKey, seededReviews);
  const reviews = liveReviews ?? localReviews;

  // Composer state
  const [newRating, setNewRating] = useState<number>(5);
  const [newComment, setNewComment] = useState('');
  const [formError, setFormError] = useState('');
  const [profileGateOpen, setProfileGateOpen] = useState(false);

  // Inline edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editRating, setEditRating] = useState<number>(5);
  const [editComment, setEditComment] = useState('');
  const [editError, setEditError] = useState('');

  // Inline delete confirmation state
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const stats = useMemo(() => {
    if (reviews.length === 0) {
      return { avg: fallbackRating.toFixed(1), count: 0 };
    }
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return {
      avg: (sum / reviews.length).toFixed(1),
      count: reviews.length,
    };
  }, [reviews, fallbackRating]);

  const isOwnReview = (rev: ReviewEntry): boolean => {
    if (!isLoggedIn || !user) return false;
    if (rev.authorId === user.id) return true;
    if (user.email && rev.authorEmail.toLowerCase() === user.email.toLowerCase()) {
      return true;
    }
    return false;
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn || !user) {
      setFormError('Please sign in to post a review.');
      return;
    }
    if (!getProfileCompletion(user).isComplete) {
      setProfileGateOpen(true);
      return;
    }

    const trimmed = newComment.trim();
    if (trimmed.length < 4) {
      setFormError(minLengthError);
      return;
    }

    if (onCreateReview) {
      try {
        await onCreateReview(newRating, trimmed);
        setNewComment('');
        setNewRating(5);
        setFormError('');
      } catch (err) {
        const apiErr = err as { data?: { message?: string; detail?: string } };
        setFormError(apiErr?.data?.message || apiErr?.data?.detail || 'Could not post review.');
      }
      return;
    }

    const created: ReviewEntry = {
      id: `rev-${Date.now()}`,
      authorId: user.id,
      authorName: user.name,
      authorEmail: user.email,
      authorAvatar: user.avatarUrl || user.avatar,
      authorUniversity: user.university || 'NotoLoop Student',
      rating: newRating,
      comment: trimmed,
      createdAt: formatTodayLabel(),
    };

    writeReviewsToStorage(storageKey, [created, ...reviews]);
    setNewComment('');
    setNewRating(5);
    setFormError('');
  };

  const startEditing = (rev: ReviewEntry) => {
    setConfirmDeleteId(null);
    setEditingId(rev.id);
    setEditRating(rev.rating);
    setEditComment(rev.comment);
    setEditError('');
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditComment('');
    setEditError('');
  };

  const handleSaveEdit = async (reviewId: string) => {
    const trimmed = editComment.trim();
    if (trimmed.length < 4) {
      setEditError(minLengthError);
      return;
    }

    if (onUpdateReview) {
      try {
        await onUpdateReview(reviewId, editRating, trimmed);
        setEditingId(null);
        setEditComment('');
        setEditError('');
      } catch (err) {
        const apiErr = err as { data?: { message?: string; detail?: string } };
        setEditError(apiErr?.data?.message || apiErr?.data?.detail || 'Could not update review.');
      }
      return;
    }

    const updatedList = reviews.map((rev) =>
      rev.id === reviewId && isOwnReview(rev)
        ? {
            ...rev,
            rating: editRating,
            comment: trimmed,
            updatedAt: formatTodayLabel(),
          }
        : rev
    );

    writeReviewsToStorage(storageKey, updatedList);
    setEditingId(null);
    setEditComment('');
    setEditError('');
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (onDeleteReview) {
      try {
        await onDeleteReview(reviewId);
        setConfirmDeleteId(null);
      } catch {
        // Ignore
      }
      return;
    }
    const filtered = reviews.filter(
      (rev) => !(rev.id === reviewId && isOwnReview(rev))
    );
    writeReviewsToStorage(storageKey, filtered);
    setConfirmDeleteId(null);
    if (editingId === reviewId) {
      setEditingId(null);
    }
  };

  if (isLoading) {
    return <ReviewsBoardSkeleton />;
  }

  const composerAvatar =
    resolveMediaUrl(user?.avatarUrl || user?.avatar) || DEFAULT_AVATAR_URL;
  return (
    <section
      id={containerId}
      className={
        withTopDivider
          ? 'mt-12 pt-10 border-t border-slate-200 space-y-6'
          : 'space-y-6'
      }
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <h2 className="text-xl sm:text-2xl font-bold text-[#003366] tracking-tight">
              {title}
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
              <MessageSquare className="w-3.5 h-3.5 text-[#003366]" />
              <span>{stats.count}</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500">{subtitle}</p>
        </div>

        {/* Rating Summary Pill */}
        <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 shadow-2xs self-start sm:self-auto">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= Math.round(Number(stats.avg))
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-slate-200'
                }`}
              />
            ))}
          </div>
          <div className="text-sm font-bold text-[#003366]">
            {stats.avg}{' '}
            <span className="text-xs font-medium text-slate-500">
              / 5.0 ({stats.count} {stats.count === 1 ? 'review' : 'reviews'})
            </span>
          </div>
        </div>
      </div>

      {/* Write a Review Box (Authenticated Only) */}
      <div className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-2xs">
        {isLoggedIn && user ? (
          <form onSubmit={handleSubmitReview} className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {composerAvatar ? (
                  <img
                    src={composerAvatar}
                    alt={user.name}
                    className="w-9 h-9 rounded-full object-cover shrink-0 border border-slate-200"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-[#003366] text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {getInitials(user.name)}
                  </div>
                )}
                <div>
                  <p className="text-sm font-bold text-[#003366]">{user.name}</p>
                  <p className="text-xs text-slate-500">
                    Signed-in student · {user.university}
                  </p>
                </div>
              </div>

              {/* Star Selector */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-medium text-slate-500 mr-1">
                  Rating:
                </span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewRating(star)}
                    aria-label={`Rate ${star} out of 5`}
                    className="p-0.5 cursor-pointer hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= newRating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-300 hover:text-amber-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <textarea
                rows={3}
                value={newComment}
                onChange={(e) => {
                  setNewComment(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder={composerPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16] focus:border-transparent transition-all resize-y"
              />
              {formError && (
                <p className="text-xs font-semibold text-rose-600">{formError}</p>
              )}
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-slate-400">
                You can edit or delete your own reviews anytime.
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs sm:text-sm font-bold shadow-xs transition-all cursor-pointer active:scale-[0.99]"
              >
                <Send className="w-3.5 h-3.5 text-[#8BD81B]" />
                <span>{submitLabel}</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-1">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#003366] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-bold text-[#003366]">{signInTitle}</p>
                <p className="text-xs text-slate-500">{signInSubtitle}</p>
              </div>
            </div>
            <Link
              href={`/login?redirect=${encodeURIComponent(redirectPath)}`}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold shrink-0 transition-colors"
            >
              Sign In to Review
            </Link>
          </div>
        )}
      </div>

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center space-y-1.5">
          <p className="text-sm font-bold text-[#003366]">{emptyTitle}</p>
          <p className="text-xs text-slate-500">{emptySubtitle}</p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {reviews.map((rev) => {
            const own = isOwnReview(rev);
            const isEditing = editingId === rev.id;
            const isConfirmingDelete = confirmDeleteId === rev.id;

            return (
              <article
                key={rev.id}
                className={`rounded-2xl border p-5 sm:p-6 transition-colors ${
                  own
                    ? 'bg-white border-[#84CC16]/60 shadow-2xs'
                    : 'bg-white border-slate-200/90'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  {/* Reviewer Info */}
                  <div className="flex items-center gap-3">
                    {rev.authorAvatar ? (
                      <img
                        src={resolveMediaUrl(rev.authorAvatar) || rev.authorAvatar}
                        alt={rev.authorName}
                        className={`w-10 h-10 rounded-full object-cover shrink-0 border ${
                          own ? 'border-[#84CC16]/70' : 'border-slate-200'
                        }`}
                      />
                    ) : (
                      <div
                        className={`w-10 h-10 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                          own
                            ? 'bg-[#ECF9D6] text-[#3F6212] border border-[#84CC16]/50'
                            : 'bg-slate-100 text-[#003366]'
                        }`}
                      >
                        {getInitials(rev.authorName)}
                      </div>
                    )}

                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-bold text-[#003366]">
                          {rev.authorName}
                        </span>
                        {own && (
                          <span className="px-2 py-0.5 rounded-full bg-[#ECF9D6] text-[#3F6212] text-[10px] font-bold">
                            Your Review
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">
                        {rev.authorUniversity} · {rev.createdAt}
                        {rev.updatedAt ? ` (Edited ${rev.updatedAt})` : ''}
                      </p>
                    </div>
                  </div>

                  {/* Right Side: Rating + Own Review Edit/Delete Controls */}
                  <div className="flex items-center gap-3 flex-wrap">
                    {!isEditing && (
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3.5 h-3.5 ${
                              star <= rev.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                    )}

                    {own && !isEditing && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => startEditing(rev)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-[#003366]/40 text-xs font-semibold text-[#003366] transition-colors cursor-pointer"
                          title="Edit your review"
                        >
                          <Pencil className="w-3 h-3" />
                          <span>Edit</span>
                        </button>

                        {isConfirmingDelete ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleDeleteReview(rev.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors cursor-pointer"
                            >
                              <Check className="w-3 h-3" />
                              <span>Confirm</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="inline-flex items-center px-2 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-600 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(rev.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-rose-200 bg-rose-50/70 hover:bg-rose-100 text-xs font-semibold text-rose-700 transition-colors cursor-pointer"
                            title="Delete your review"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Delete</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Comment Text OR Inline Edit Box */}
                {isEditing ? (
                  <div className="mt-4 space-y-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-semibold text-slate-600 mr-1">
                        Update rating:
                      </span>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setEditRating(star)}
                          aria-label={`Update rating to ${star} out of 5`}
                          className="p-0.5 cursor-pointer"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              star <= editRating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>

                    <textarea
                      rows={3}
                      value={editComment}
                      onChange={(e) => {
                        setEditComment(e.target.value);
                        if (editError) setEditError('');
                      }}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#84CC16] focus:border-transparent"
                    />
                    {editError && (
                      <p className="text-xs font-semibold text-rose-600">
                        {editError}
                      </p>
                    )}

                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={cancelEditing}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-600 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Cancel</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(rev.id)}
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5 text-[#8BD81B]" />
                        <span>Save Changes</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                    {rev.comment}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}
      <ProfileIncompleteModal
        open={profileGateOpen}
        onClose={() => setProfileGateOpen(false)}
        actionLabel="post reviews and compliments"
      />
    </section>
  );
};
