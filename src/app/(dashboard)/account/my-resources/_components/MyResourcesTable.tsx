'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Plus,
  Eye,
  Download,
  ToggleLeft,
  ToggleRight,
  Edit2,
  Trash2,
  CheckCircle,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Upload,
  FileUp,
  Sparkles,
} from 'lucide-react';
import { USER_UPLOADED_RESOURCES } from '@/constants/mockData';
import { useAuth } from '@/context/AuthContext';
import { getProfileCompletion } from '@/lib/profileCompletion';
import { UserUploadedResource } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { ModerationStepsFlow, getNoteModerationProgress } from './ModerationStepsFlow';

export const MyResourcesTable: React.FC = () => {
  const { user } = useAuth();
  const profileCompletion = getProfileCompletion(user);
  const isAccountVerified = Boolean(
    user && (user.is_verified || profileCompletion.isComplete)
  );

  const [resources, setResources] = useState<UserUploadedResource[]>(
    USER_UPLOADED_RESOURCES
  );
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string>(() => {
    const firstUnpublished = USER_UPLOADED_RESOURCES.find(
      (r) => r.status !== 'Published'
    );
    return firstUnpublished ? firstUnpublished.id : 'overall';
  });
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'unpublished' | 'published'
  >('all');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState<UserUploadedResource | null>(null);

  // Edit form state
  const [editFormData, setEditFormData] = useState({
    title: '',
    courseCode: '',
    university: '',
    price: 99,
    status: 'Published' as 'Published' | 'Draft' | 'Unlisted' | 'In Review',
  });
  const [editFile, setEditFile] = useState<File | null>(null);

  // New Note form state
  const [formData, setFormData] = useState({
    title: '',
    courseCode: '',
    university: 'North South University - NSU',
    price: 99,
    docType: 'Notes',
  });
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Auto-open upload modal if ?action=upload is passed (e.g., from hero banner)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('action') === 'upload') {
        setUploadModalOpen(true);
      }
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // 1. Toggle Selling / Paused Status
  const toggleStatus = (id: string) => {
    setResources((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          if (item.status === 'In Review') {
            showToast(
              `"${item.title}" is currently In Review by admin. Once approved, it will be published to the marketplace.`
            );
            return item;
          }

          const nextStatus = item.status === 'Published' ? 'Unlisted' : 'Published';
          showToast(
            nextStatus === 'Published'
              ? `"${item.title}" is now LIVE and SELLING on the marketplace!`
              : `"${item.title}" is now PAUSED from selling.`
          );
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );
  };

  // 2. Open Edit Modal
  const handleOpenEdit = (res: UserUploadedResource) => {
    setSelectedResource(res);
    setEditFile(null);
    setEditFormData({
      title: res.title,
      courseCode: res.courseCode,
      university: res.university,
      price: res.price,
      status: res.status,
    });
    setEditModalOpen(true);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedResource) return;

    setResources((prev) =>
      prev.map((item) =>
        item.id === selectedResource.id
          ? {
              ...item,
              title: editFormData.title,
              courseCode: editFormData.courseCode,
              university: editFormData.university,
              price: Number(editFormData.price),
              status: editFormData.status,
            }
          : item
      )
    );

    setEditModalOpen(false);
    showToast(
      editFile
        ? `Note "${editFormData.title}" and new PDF master file updated successfully!`
        : `Note "${editFormData.title}" updated successfully!`
    );
  };

  // 4. Open Delete Confirmation Modal
  const handleOpenDelete = (res: UserUploadedResource) => {
    setSelectedResource(res);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!selectedResource) return;
    const deletedTitle = selectedResource.title;

    setResources((prev) => prev.filter((item) => item.id !== selectedResource.id));
    setDeleteModalOpen(false);
    setSelectedResource(null);
    showToast(`Note "${deletedTitle}" has been permanently removed.`);
  };

  // 5. Download Handler
  const handleDownload = (title: string) => {
    showToast(`Downloading master PDF for "${title}"...`);
  };

  // Create Note Handler -> Submitted initially as "In Review"
  const handleCreateResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    const newItem: UserUploadedResource = {
      id: `upl-${Date.now()}`,
      slug: formData.title.toLowerCase().replace(/\s+/g, '-'),
      title: formData.title,
      courseCode: formData.courseCode || 'GEN201',
      university: formData.university,
      price: Number(formData.price),
      salesCount: 0,
      earnings: 0,
      status: 'In Review', // Initial status is In Review
      docType: formData.docType as any,
      uploadedAt: 'Just now (In Review)',
      downloads: 0,
      rating: 0,
      thumbnailUrl:
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop&q=80',
    };

    setResources([newItem, ...resources]);
    setSelectedWorkflowId(newItem.id);
    setFormData({
      title: '',
      courseCode: '',
      university: 'North South University - NSU',
      price: 99,
      docType: 'Notes',
    });
    setUploadFile(null);
    setUploadModalOpen(false);
    showToast(
      `🎉 Note "${newItem.title}" submitted! It is now IN REVIEW by our moderation team before appearing on the marketplace.`
    );
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 p-4 rounded-2xl bg-[#003366] text-white border-2 border-[#84CC16] shadow-2xl flex items-center gap-3 animate-in slide-in-from-top-4 duration-200 max-w-md">
          <CheckCircle2 className="w-5 h-5 text-[#84CC16] shrink-0" />
          <p className="text-xs sm:text-sm font-bold leading-relaxed">{toastMessage}</p>
        </div>
      )}

      {/* Header and Upload Note Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#0B1B3D] tracking-tight">
            My Uploaded Notes
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage your course notes, review moderation status, toggle sales, and update documents
          </p>
        </div>

        <button
          onClick={() => setUploadModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1B3D] hover:bg-[#142d5f] text-white text-xs font-bold border border-[#84CC16]/40 shadow-xs transition-all cursor-pointer w-full sm:w-auto"
        >
          <Plus className="w-4 h-4 text-[#84CC16]" />
          <span>+ Upload New Note</span>
        </button>
      </div>

      {/* Moderation & Publishing Steps Flow (0% to 100%) */}
      <ModerationStepsFlow
        isAccountVerified={isAccountVerified}
        resources={resources}
        selectedResourceId={selectedWorkflowId}
        onSelectResourceId={setSelectedWorkflowId}
      />

      {/* Main Table Card */}
      <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
        {/* Filter Tabs: All / Unpublished / Published */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200/80 w-fit">
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              statusFilter === 'all'
                ? 'bg-[#0B1B3D] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#0B1B3D]'
            }`}
          >
            All Notes ({resources.length})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('unpublished')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              statusFilter === 'unpublished'
                ? 'bg-[#0B1B3D] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#0B1B3D]'
            }`}
          >
            Unpublished / In Review (
            {resources.filter((r) => r.status !== 'Published').length})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('published')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              statusFilter === 'published'
                ? 'bg-[#0B1B3D] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#0B1B3D]'
            }`}
          >
            Published ({resources.filter((r) => r.status === 'Published').length})
          </button>
        </div>

        <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
          <table className="w-full text-left text-xs min-w-[820px]">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                <th className="pb-3 pl-2">Resource</th>
                <th className="pb-3 text-center">Status</th>
                <th className="pb-3 text-center">Price</th>
                <th className="pb-3 text-center">Sales</th>
                <th className="pb-3 text-right">Earnings</th>
                <th className="pb-3 text-right pr-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {resources
                .filter((item) => {
                  if (statusFilter === 'unpublished') return item.status !== 'Published';
                  if (statusFilter === 'published') return item.status === 'Published';
                  return true;
                })
                .map((item) => {
                  const rowProgress = getNoteModerationProgress(
                    isAccountVerified,
                    item.status
                  );
                  const isRowTracked = selectedWorkflowId === item.id;
                  return (
                <tr
                  key={item.id}
                  className={`transition-colors ${
                    isRowTracked
                      ? 'bg-sky-50/60'
                      : 'hover:bg-slate-50/80'
                  }`}
                >
                  {/* Thumbnail & Title */}
                  <td className="py-4 pl-2 max-w-xs">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-slate-200 shrink-0">
                        <Image
                          src={item.thumbnailUrl}
                          alt={item.title}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <Link
                          href={`/resources/${item.slug}`}
                          className="font-bold text-[#003366] hover:text-[#002244] text-sm line-clamp-1 block transition-colors"
                        >
                          {item.title}
                        </Link>
                        <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5 truncate">
                          <span>{item.university} • {item.courseCode}</span>
                          <span>•</span>
                          <span>Uploaded {item.uploadedAt}</span>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Status Badge: Published, In Review, Draft, Unlisted */}
                  <td
                    className="py-4 text-center cursor-pointer"
                    onClick={() => setSelectedWorkflowId(item.id)}
                    title="Click to track publishing progress (0%–100%)"
                  >
                    {item.status === 'Published' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-lime-50 text-lime-800 border border-lime-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16]" />
                        <span>Published</span>
                      </span>
                    )}

                    {item.status === 'In Review' && (
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 shadow-2xs"
                        title="Submitted to Admin / Moderator for review and approval"
                      >
                        <Clock className="w-3 h-3 text-amber-600 animate-pulse" />
                        <span>In Review</span>
                      </span>
                    )}

                    {item.status === 'Draft' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                        <span>Draft</span>
                      </span>
                    )}

                    {item.status === 'Unlisted' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
                        <span>Paused</span>
                      </span>
                    )}

                    {/* Mini 0%-100% Step Score per Note */}
                    <div className="mt-1.5 mx-auto w-24 space-y-0.5">
                      <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            rowProgress.score === 100
                              ? 'bg-emerald-500'
                              : rowProgress.score >= 50
                                ? 'bg-amber-500'
                                : 'bg-slate-400'
                          }`}
                          style={{ width: `${rowProgress.score}%` }}
                        />
                      </div>
                      <span className="block text-[9px] font-mono font-bold text-slate-500">
                        {rowProgress.score}% • Step {rowProgress.activeStep}/4
                      </span>
                    </div>
                  </td>

                  {/* Price */}
                  <td className="py-4 text-center font-bold text-slate-800">
                    ৳{item.price}
                  </td>

                  {/* Sales */}
                  <td className="py-4 text-center font-bold text-slate-700">
                    {item.salesCount}
                  </td>

                  {/* Total Earnings */}
                  <td className="py-4 text-right font-black text-[#0B1B3D] text-sm">
                    ৳{item.earnings.toLocaleString('en-US')}
                  </td>

                  {/* 5 Action Buttons: View, Selling / Paused, Edit, Download, Delete */}
                  <td className="py-4 text-right pr-2">
                    <div className="flex items-center justify-end gap-1.5 flex-nowrap">
                      {/* 1. View button */}
                      <Link
                        href={`/resources/${item.slug}`}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-[#0B1B3D] text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                        title="View Note Preview"
                      >
                        <Eye className="w-3.5 h-3.5 text-slate-500" />
                        <span>View</span>
                      </Link>

                      {/* 2. Selling / Paused Status Toggle */}
                      <button
                        onClick={() => toggleStatus(item.id)}
                        className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                          item.status === 'Published'
                            ? 'border-lime-300 bg-lime-50 text-lime-800 hover:bg-lime-100'
                            : 'border-slate-300 bg-slate-50 text-slate-600 hover:bg-slate-100'
                        }`}
                        title={
                          item.status === 'Published'
                            ? 'Active for Selling (Click to Pause)'
                            : item.status === 'In Review'
                            ? 'In Review by Admin (Paused)'
                            : 'Selling Paused (Click to Resume Selling)'
                        }
                      >
                        {item.status === 'Published' ? (
                          <>
                            <ToggleRight className="w-4 h-4 text-[#84CC16]" />
                            <span>Selling</span>
                          </>
                        ) : (
                          <>
                            <ToggleLeft className="w-4 h-4 text-slate-400" />
                            <span>Paused</span>
                          </>
                        )}
                      </button>

                      {/* 3. Edit Note */}
                      <button
                        onClick={() => handleOpenEdit(item)}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-[#003366] bg-white text-slate-700 hover:text-[#003366] text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                        title="Edit Note Details, Price & File"
                      >
                        <Edit2 className="w-3.5 h-3.5 text-slate-500" />
                        <span>Edit</span>
                      </button>

                      {/* 4. Download master file */}
                      <button
                        onClick={() => handleDownload(item.title)}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-emerald-300 bg-white text-slate-700 hover:text-emerald-700 hover:bg-emerald-50/50 text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                        title="Download Original Master PDF"
                      >
                        <Download className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Download</span>
                      </button>

                      {/* 5. Delete Note */}
                      <button
                        onClick={() => handleOpenDelete(item)}
                        className="px-2.5 py-1.5 rounded-lg border border-rose-200 hover:border-rose-300 bg-rose-50/70 hover:bg-rose-100 text-rose-700 text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                        title="Delete Note"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-rose-600" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload New Note Modal */}
      <Modal
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        title="Upload Course Note"
        description="Share your handwritten lectures or test solutions with peers."
        maxWidth="lg"
      >
        <form onSubmit={handleCreateResource} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-[#0B1B3D]">
              Note Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. NSU MAT120 Calculus Full Syllabus Cheat Sheet"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:border-[#0B1B3D] focus:ring-2 focus:ring-[#0B1B3D]/10 transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#0B1B3D]">
                Course Code *
              </label>
              <input
                type="text"
                required
                value={formData.courseCode}
                onChange={(e) => setFormData({ ...formData, courseCode: e.target.value })}
                placeholder="MAT120"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:border-[#0B1B3D] focus:ring-2 focus:ring-[#0B1B3D]/10 transition-all"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#0B1B3D]">
                Price (BDT ৳) *
              </label>
              <input
                type="number"
                min="0"
                max="1000"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:border-[#0B1B3D] focus:ring-2 focus:ring-[#0B1B3D]/10 transition-all"
              />
            </div>
          </div>

          {/* PDF File Upload Field */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-[#0B1B3D]">
              Upload PDF File *
            </label>
            <div className="relative p-5 rounded-2xl border-2 border-dashed border-slate-200 hover:border-[#003366] text-center cursor-pointer bg-slate-50 transition-colors group">
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    setUploadFile(e.target.files[0]);
                  }
                }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <FileText className="w-7 h-7 text-[#003366] mx-auto mb-1 group-hover:scale-105 transition-transform" />
              <span className="text-xs font-bold text-[#003366] block">
                {uploadFile ? uploadFile.name : 'Choose PDF or Drop Here'}
              </span>
              <span className="text-[10px] text-slate-400">
                {uploadFile
                  ? `${(uploadFile.size / (1024 * 1024)).toFixed(2)} MB • Ready`
                  : 'Up to 50MB (Will be placed In Review for approval)'}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              Your note will be reviewed by our moderation team before appearing live to buyers.
            </span>
          </div>

          <Button type="submit" variant="primary" fullWidth size="lg">
            Submit for Moderator Review
          </Button>
        </form>
      </Modal>

      {/* Edit Note Modal with File Upload Field */}
      <Modal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit Note Details &amp; Replace File"
        description="Update your course note information, pricing, status, or upload a new PDF file."
        maxWidth="md"
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-[#0B1B3D]">
              Note Title *
            </label>
            <input
              type="text"
              required
              value={editFormData.title}
              onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#0B1B3D]">
                Course Code *
              </label>
              <input
                type="text"
                required
                value={editFormData.courseCode}
                onChange={(e) => setEditFormData({ ...editFormData, courseCode: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#0B1B3D]">
                Price (BDT ৳) *
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 font-bold text-slate-700">৳</span>
                <input
                  type="number"
                  min="0"
                  max="5000"
                  required
                  value={editFormData.price}
                  onChange={(e) => setEditFormData({ ...editFormData, price: Number(e.target.value) })}
                  className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
                />
              </div>
            </div>
          </div>

          {/* File Upload / Replace Field in Edit Modal */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#0B1B3D]">
                Master PDF File
              </label>
              {editFile ? (
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>New file attached</span>
                </span>
              ) : (
                <span className="text-[10px] font-mono text-slate-400">
                  Current: {selectedResource?.slug || 'note'}.pdf
                </span>
              )}
            </div>

            <div className="relative p-4 rounded-2xl border-2 border-dashed border-slate-200 hover:border-[#003366] bg-slate-50 transition-colors text-center group cursor-pointer">
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    setEditFile(e.target.files[0]);
                  }
                }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div className="flex flex-col items-center justify-center gap-1 pointer-events-none">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#003366] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <FileUp className="w-4 h-4 text-[#003366]" />
                </div>
                <span className="text-xs font-bold text-slate-800">
                  {editFile ? editFile.name : 'Click or drop to replace PDF file'}
                </span>
                <span className="text-[10px] text-slate-400">
                  {editFile
                    ? `${(editFile.size / (1024 * 1024)).toFixed(2)} MB • Ready to save`
                    : 'PDF up to 50MB (Replaces master file for buyers)'}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#0B1B3D]">
              Marketplace Sale Status
            </label>
            <select
              value={editFormData.status}
              onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value as any })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
            >
              <option value="Published">Published (Actively Selling on Marketplace)</option>
              <option value="In Review">In Review (Pending Admin Approval)</option>
              <option value="Unlisted">Unlisted (Paused from Selling)</option>
              <option value="Draft">Draft</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => setEditModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md">
              Save Changes &amp; File
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Uploaded Note"
        description="Are you sure you want to delete this resource?"
        maxWidth="md"
      >
        <div className="space-y-4">
          {selectedResource && (
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-slate-200 shrink-0">
                <Image
                  src={selectedResource.thumbnailUrl}
                  alt={selectedResource.title}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-[#003366] text-xs sm:text-sm truncate">
                  {selectedResource.title}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {selectedResource.university} • {selectedResource.courseCode} • ৳{selectedResource.price}
                </p>
              </div>
            </div>
          )}

          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span className="leading-relaxed">
              This action cannot be undone. This note will be permanently deleted from your library and removed from all marketplace listings.
            </span>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => setDeleteModalOpen(false)}
            >
              Cancel
            </Button>
            <button
              type="button"
              onClick={handleConfirmDelete}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Yes, Delete Note</span>
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
