'use client';

import React, { useMemo } from 'react';
import { ResourceItem } from '@/types';
import { ReviewsBoard, type ReviewEntry } from '@/components/shared/ReviewsBoard';
import { resolveMediaUrl } from '@/lib/apiConfig';
import {
  useDeleteResourceReviewMutation,
  useGetResourceBySlugQuery,
  useSubmitResourceReviewMutation,
  useUpdateResourceReviewMutation,
} from '@/store/api/endpoints';

function buildSeededNoteReviews(resource: ResourceItem): ReviewEntry[] {
  return [
    {
      id: `rev-${resource.slug}-own-seller`,
      authorId: 'usr_seller_02',
      authorName: 'Sarah Tasnim',
      authorEmail: 'seller@gmail.com',
      authorAvatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      authorUniversity: 'North South University',
      rating: 5,
      comment: `Super clean ${resource.courseCode} notes! The worked examples matched our ${resource.university} midterm pattern almost step-for-step and saved me hours of revision.`,
      createdAt: '2 Dec 2026',
    },
    {
      id: `rev-${resource.slug}-own-student`,
      authorId: 'usr_student_01',
      authorName: 'Tanvir Hasan',
      authorEmail: 'student@gmail.com',
      authorAvatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      authorUniversity: 'BRAC University',
      rating: 5,
      comment: `Loved how organized this ${resource.subject} pack is. All key formulas and past-paper solutions are highlighted clearly for quick last-night review.`,
      createdAt: '29 Nov 2026',
    },
    {
      id: `rev-${resource.slug}-peer-1`,
      authorId: 'usr_peer_rafiq',
      authorName: 'Rafiqul Islam',
      authorEmail: 'rafiq.buet@example.com',
      authorUniversity: 'BUET',
      rating: 4,
      comment:
        'Very clear explanations and neat formatting throughout all pages. Would love a couple more practice problems at the end, otherwise top notch!',
      createdAt: '24 Nov 2026',
    },
    {
      id: `rev-${resource.slug}-peer-2`,
      authorId: 'usr_peer_nusrat',
      authorName: 'Nusrat Jahan',
      authorEmail: 'nusrat.nsu@example.com',
      authorUniversity: 'NSU',
      rating: 5,
      comment:
        'Bought this right before finals and used it together with NotoAITutor. Everything was easy to follow and accurate.',
      createdAt: '18 Nov 2026',
    },
  ];
}

interface NoteReviewsSectionProps {
  resource: ResourceItem;
}

export const NoteReviewsSection: React.FC<NoteReviewsSectionProps> = ({
  resource,
}) => {
  const seededReviews = useMemo(
    () => buildSeededNoteReviews(resource),
    [resource]
  );
  const { data: liveResource, isLoading } = useGetResourceBySlugQuery(resource.slug);
  const [submitReview] = useSubmitResourceReviewMutation();
  const [updateReview] = useUpdateResourceReviewMutation();
  const [deleteReview] = useDeleteResourceReviewMutation();

  const liveReviews = useMemo<ReviewEntry[] | undefined>(() => {
    if (!liveResource?.reviews) return undefined;
    return liveResource.reviews.map((rev) => ({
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
  }, [liveResource?.reviews]);

  return (
    <ReviewsBoard
      containerId="note-reviews"
      withTopDivider
      storageKey={`note_reviews_${resource.slug}`}
      seededReviews={seededReviews}
      liveReviews={liveReviews}
      isLoading={isLoading}
      onCreateReview={async (rating, comment) => {
        await submitReview({ slug: resource.slug, rating, comment }).unwrap();
      }}
      onUpdateReview={async (reviewId, rating, comment) => {
        await updateReview({
          slug: resource.slug,
          reviewId: Number(reviewId),
          rating,
          comment,
        }).unwrap();
      }}
      onDeleteReview={async (reviewId) => {
        await deleteReview({
          slug: resource.slug,
          reviewId: Number(reviewId),
        }).unwrap();
      }}
      fallbackRating={liveResource?.rating ?? resource.rating}
      title="Student Reviews"
      subtitle={
        <>
          Feedback from students who studied with{' '}
          <span className="font-semibold text-slate-700">
            {resource.courseCode}
          </span>{' '}
          notes
        </>
      }
      composerPlaceholder={`Write a helpful review about "${resource.title}"...`}
      submitLabel="Post Review"
      signInTitle="Sign in to leave a review"
      signInSubtitle="Only signed-in students can post, edit, or manage reviews on study notes."
      redirectPath={`/resources/${resource.slug}`}
      emptyTitle="No reviews yet"
      emptySubtitle="Be the first student to share your thoughts on this note."
    />
  );
};
