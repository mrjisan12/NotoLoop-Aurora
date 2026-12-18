'use client';

import React, { useMemo } from 'react';
import { StudentStore } from '@/types';
import { ReviewsBoard, type ReviewEntry } from '@/components/shared/ReviewsBoard';
import { resolveMediaUrl } from '@/lib/apiConfig';
import {
  useDeleteStoreReviewMutation,
  useGetStoreReviewsQuery,
  useSubmitStoreReviewMutation,
  useUpdateStoreReviewMutation,
} from '@/store/api/endpoints';

export function getStoreReviewsKey(username: string): string {
  return `store_reviews_${username}`;
}

export function buildSeededStoreReviews(store: StudentStore): ReviewEntry[] {
  return [
    {
      id: `store-rev-${store.username}-own-seller`,
      authorId: 'usr_seller_02',
      authorName: 'Sarah Tasnim',
      authorEmail: 'seller@gmail.com',
      authorAvatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      authorUniversity: 'North South University',
      rating: 5,
      comment: `${store.storeName} consistently uploads super organized and exam-focused study packs. Every file I checked from ${store.university} was clean and reliable.`,
      createdAt: '3 Dec 2026',
    },
    {
      id: `store-rev-${store.username}-own-student`,
      authorId: 'usr_student_01',
      authorName: 'Tanvir Hasan',
      authorEmail: 'student@gmail.com',
      authorAvatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      authorUniversity: 'BRAC University',
      rating: 5,
      comment: `Big compliment to ${store.ownerName || store.storeName} — fast replies whenever I had a topic question, and the revision summaries are super crisp.`,
      createdAt: '27 Nov 2026',
    },
    {
      id: `store-rev-${store.username}-peer-1`,
      authorId: 'usr_peer_fahim',
      authorName: 'Fahim Shakil',
      authorEmail: 'fahim.nsu@example.com',
      authorUniversity: 'NSU · ECE',
      rating: 5,
      comment:
        'Hands down one of the most helpful creator stores on Notoloop. Clean formatting, clear problem sets, and great value for exam prep.',
      createdAt: '21 Nov 2026',
    },
    {
      id: `store-rev-${store.username}-peer-2`,
      authorId: 'usr_peer_sabrina',
      authorName: 'Sabrina Rahman',
      authorEmail: 'sabrina.iub@example.com',
      authorUniversity: 'IUB · BBA',
      rating: 4,
      comment:
        'Really appreciate the clear previews and well-structured notes from this store. Makes quick revision so much easier before finals.',
      createdAt: '15 Nov 2026',
    },
  ];
}

interface StoreReviewsSectionProps {
  store: StudentStore;
}

export const StoreReviewsSection: React.FC<StoreReviewsSectionProps> = ({
  store,
}) => {
  const seededReviews = useMemo(() => buildSeededStoreReviews(store), [store]);
  const { data: liveStoreReviews, isLoading } = useGetStoreReviewsQuery({
    username: store.username,
    page: 1,
    limit: 20,
  });
  const [submitStoreReview] = useSubmitStoreReviewMutation();
  const [updateStoreReview] = useUpdateStoreReviewMutation();
  const [deleteStoreReview] = useDeleteStoreReviewMutation();

  const liveReviews = useMemo<ReviewEntry[] | undefined>(() => {
    if (!liveStoreReviews?.items) return undefined;
    return liveStoreReviews.items.map((rev) => ({
      id: String(rev.id),
      authorId: rev.reviewer_user_id ? String(rev.reviewer_user_id) : '',
      authorName: rev.reviewer_name,
      authorEmail: '',
      authorAvatar: resolveMediaUrl(rev.reviewer_avatar_url) || undefined,
      authorUniversity: rev.reviewer_institution || 'NotoLoop Student',
      rating: rev.rating,
      comment: rev.comment,
      createdAt: rev.created_at.slice(0, 10),
    }));
  }, [liveStoreReviews?.items]);

  return (
    <ReviewsBoard
      containerId="store-reviews"
      storageKey={getStoreReviewsKey(store.username)}
      seededReviews={seededReviews}
      liveReviews={liveReviews}
      isLoading={isLoading}
      onCreateReview={async (rating, comment) => {
        await submitStoreReview({ username: store.username, rating, comment }).unwrap();
      }}
      onUpdateReview={async (reviewId, rating, comment) => {
        await updateStoreReview({
          username: store.username,
          reviewId: Number(reviewId),
          rating,
          comment,
        }).unwrap();
      }}
      onDeleteReview={async (reviewId) => {
        await deleteStoreReview({
          username: store.username,
          reviewId: Number(reviewId),
        }).unwrap();
      }}
      fallbackRating={liveStoreReviews?.summary?.average_rating ?? store.rating}
      title="Store Reviews & Compliments"
      subtitle={
        <>
          Student compliments and feedback for{' '}
          <span className="font-semibold text-slate-700">
            {store.storeName}
          </span>
        </>
      }
      composerPlaceholder={`Share your compliments or feedback for ${store.storeName}...`}
      submitLabel="Post Compliment"
      minLengthError="Please write a short compliment or review (at least 4 characters)."
      signInTitle="Sign in to share a store compliment"
      signInSubtitle="Only signed-in students can post, edit, or manage compliments and reviews for this store."
      redirectPath={`/stores/${store.username}`}
      emptyTitle="No store reviews yet"
      emptySubtitle={`Be the first student to leave a compliment for ${store.storeName}.`}
    />
  );
};
