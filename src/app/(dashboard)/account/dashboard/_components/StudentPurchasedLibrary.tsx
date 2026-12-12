'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  Download,
  Bot,
  Star,
  ExternalLink,
  CheckCircle2,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { resolveMediaUrl } from '@/lib/apiConfig';
import {
  useGetPurchasedLibraryQuery,
  useSubmitResourceReviewMutation,
} from '@/store/api/endpoints';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { TableSkeleton } from '@/components/shared/Skeletons';

interface LibraryRow {
  id: string;
  slug: string;
  title: string;
  seller: string;
  institution: string;
  price: number;
  date: string;
  file_type: string;
  download_url: string;
}

export const StudentPurchasedLibrary: React.FC = () => {
  const { user, isLoggedIn } = useAuth();
  const { data: apiLibrary, isLoading } = useGetPurchasedLibraryQuery(undefined, {
    skip: !isLoggedIn,
  });
  const [submitReview, { isLoading: isSubmittingReview }] =
    useSubmitResourceReviewMutation();

  const purchases: LibraryRow[] = apiLibrary
    ? apiLibrary.map((item) => ({
        id: String(item.purchase_id),
        slug: item.slug,
        title: item.title,
        seller: item.seller_name,
        institution: item.course_code || item.doc_type,
        price: item.amount_paid,
        date: item.purchased_at.slice(0, 10),
        file_type: item.page_count ? `PDF (${item.page_count} pages)` : 'PDF',
        download_url: resolveMediaUrl(item.download_url) || '',
      }))
    : (user?.recent_purchases || []).map((p) => ({
        ...p,
        slug: '',
        download_url: '',
      }));

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<LibraryRow | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleDownload = (item: LibraryRow) => {
    if (item.download_url) {
      window.open(item.download_url, '_blank', 'noopener,noreferrer');
      setToastMessage(`Downloading "${item.title}" as unlocked PDF...`);
    } else {
      setToastMessage(`Sign in to download "${item.title}".`);
    }
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleOpenReview = (item: LibraryRow) => {
    setSelectedItem(item);
    setRating(5);
    setComment('');
    setReviewModalOpen(true);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem?.slug) {
      setReviewModalOpen(false);
      return;
    }
    try {
      await submitReview({
        slug: selectedItem.slug,
        rating,
        comment: comment.trim() || 'Helpful study resource!',
      }).unwrap();
      setReviewModalOpen(false);
      setToastMessage(`Review submitted for "${selectedItem.title}"! Thank you for supporting peer student creators.`);
    } catch (err) {
      const apiErr = err as { data?: { message?: string } };
      setToastMessage(apiErr?.data?.message || 'Unable to submit review right now.');
    } finally {
      setTimeout(() => {
        setToastMessage(null);
      }, 3500);
    }
  };

  if (isLoggedIn && isLoading) {
    return <TableSkeleton rows={3} />;
  }

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-black text-[#0B1B3D] tracking-tight flex items-center gap-2">
            <span>Your Purchased Notes Library</span>
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
              {purchases.length} Items
            </span>
          </h3>
          <p className="text-xs text-slate-500">
            Instant lifetime access with unlocked high-res PDF downloads and AI study assistance
          </p>
        </div>

        <Link
          href="/resources"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-bold transition-all"
        >
          <span>Find More Notes</span>
          <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
        </Link>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="p-3.5 rounded-xl bg-lime-50 border border-lime-300 text-lime-900 text-xs font-bold flex items-center gap-2 animate-in fade-in duration-200">
          <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Responsive Table / Cards */}
      <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
        <table className="w-full text-left text-xs min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[11px]">
              <th className="pb-3 pl-2">Resource</th>
              <th className="pb-3">Seller &amp; Institution</th>
              <th className="pb-3 text-center">Format</th>
              <th className="pb-3 text-right">Price Paid</th>
              <th className="pb-3 text-right pr-2">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {purchases.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                {/* Title */}
                <td className="py-4 pl-2 max-w-xs">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center shrink-0 mt-0.5">
                      <FileText className="w-5 h-5 text-[#0284C7]" />
                    </div>
                    <div>
                      <span className="font-bold text-[#0B1B3D] text-xs sm:text-sm line-clamp-1 block">
                        {item.title}
                      </span>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-0.5">
                        <Calendar className="w-3 h-3" />
                        <span>Purchased on {item.date}</span>
                      </div>
                    </div>
                  </div>
                </td>

                {/* Seller */}
                <td className="py-4">
                  <div className="font-semibold text-slate-800 text-xs">
                    {item.seller}
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 inline-block mt-0.5 border border-slate-200">
                    {item.institution}
                  </span>
                </td>

                {/* Format */}
                <td className="py-4 text-center">
                  <span className="font-mono text-[11px] font-semibold text-slate-600 px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg">
                    {item.file_type}
                  </span>
                </td>

                {/* Price */}
                <td className="py-4 text-right font-black text-[#0B1B3D] text-sm">
                  ৳{item.price}
                </td>

                {/* Actions */}
                <td className="py-4 text-right pr-2">
                  <div className="flex items-center justify-end gap-1.5">
                    {/* 1. Download PDF */}
                    <button
                      onClick={() => handleDownload(item)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-[#84CC16] bg-white text-slate-700 hover:text-[#003366] text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                      title="Download unlocked PDF"
                    >
                      <Download className="w-3.5 h-3.5 text-[#84CC16]" />
                      <span className="hidden sm:inline">Download</span>
                    </button>

                    {/* 2. Ask NotoAITutor */}
                    {/* <Link
                      href="/ai-chat"
                      className="px-2.5 py-1.5 rounded-lg bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold inline-flex items-center gap-1 transition-colors"
                      title="Ask NotoAITutor about this note"
                    >
                      <Bot className="w-3.5 h-3.5 text-[#84CC16]" />
                      <span className="hidden sm:inline">Ask AI</span>
                    </Link> */}

                    {/* 3. Leave Review */}
                    <button
                      onClick={() => handleOpenReview(item)}
                      className="p-1.5 rounded-lg text-amber-500 hover:bg-amber-50 border border-slate-200 hover:border-amber-300 transition-colors cursor-pointer"
                      title="Leave Review"
                    >
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Review Modal */}
      <Modal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        title="Review Note Quality"
        description={selectedItem ? `Rate "${selectedItem.title}" by ${selectedItem.seller}` : ''}
      >
        <form onSubmit={handleReviewSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#0B1B3D]">
              Rating Score
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-1 text-2xl transition-transform hover:scale-110 cursor-pointer"
                >
                  <Star
                    className={`w-6 h-6 ${star <= rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-300'
                      }`}
                  />
                </button>
              ))}
              <span className="text-xs font-bold text-amber-600 ml-2">
                {rating}.0 out of 5
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#0B1B3D]">
              Your Feedback (Optional)
            </label>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Was this note helpful for your midterm/finals? Did it cover the exam topics well?"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
            />
          </div>

          <Button type="submit" variant="primary" fullWidth size="md" disabled={isSubmittingReview}>
            {isSubmittingReview ? 'Submitting...' : 'Submit Rating & Review'}
          </Button>
        </form>
      </Modal>
    </div>
  );
};

