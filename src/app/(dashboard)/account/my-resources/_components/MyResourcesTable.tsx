'use client';

import React, { useState } from 'react';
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
  DollarSign,
} from 'lucide-react';
import { USER_UPLOADED_RESOURCES } from '@/constants/mockData';
import { UserUploadedResource } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

export const MyResourcesTable: React.FC = () => {
  const [resources, setResources] = useState<UserUploadedResource[]>(
    USER_UPLOADED_RESOURCES
  );
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [pricingModalOpen, setPricingModalOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState<UserUploadedResource | null>(
    null
  );
  const [newPrice, setNewPrice] = useState(99);

  // New Note form state
  const [formData, setFormData] = useState({
    title: '',
    courseCode: '',
    university: 'NSU',
    price: 99,
    docType: 'Notes',
  });

  const toggleStatus = (id: string) => {
    setResources((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextStatus = item.status === 'Published' ? 'Unlisted' : 'Published';
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );
  };

  const handleOpenPricing = (res: UserUploadedResource) => {
    setSelectedResource(res);
    setNewPrice(res.price);
    setPricingModalOpen(true);
  };

  const handleUpdatePrice = () => {
    if (!selectedResource) return;
    setResources((prev) =>
      prev.map((item) =>
        item.id === selectedResource.id ? { ...item, price: newPrice } : item
      )
    );
    setPricingModalOpen(false);
  };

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
      status: 'Published',
      docType: formData.docType as any,
      uploadedAt: 'Today',
      downloads: 0,
      rating: 5.0,
      thumbnailUrl:
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop&q=80',
    };

    setResources([newItem, ...resources]);
    setFormData({
      title: '',
      courseCode: '',
      university: 'NSU',
      price: 99,
      docType: 'Notes',
    });
    setUploadModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header and Upload Note Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            My Uploaded Notes
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage your published course materials, toggle marketplace sale status, and update pricing
          </p>
        </div>

        <button
          onClick={() => setUploadModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-bold shadow-lg shadow-purple-600/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Upload New Note</span>
        </button>
      </div>

      {/* Main Table Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#13112c] border border-slate-200/90 dark:border-purple-900/30 shadow-sm space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="pb-3 pl-2">Resource</th>
                <th className="pb-3 text-center">Status</th>
                <th className="pb-3 text-center">Price</th>
                <th className="pb-3 text-center">Sales</th>
                <th className="pb-3 text-right">Earnings</th>
                <th className="pb-3 text-right pr-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {resources.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-purple-950/20 transition-colors"
                >
                  {/* Thumbnail & Title */}
                  <td className="py-4 pl-2">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 shrink-0">
                        <Image
                          src={item.thumbnailUrl}
                          alt={item.title}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <Link
                          href={`/resources/${item.slug}`}
                          className="font-bold text-slate-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 text-sm line-clamp-1 block"
                        >
                          {item.title}
                        </Link>
                        <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                          <span>{item.university} • {item.courseCode}</span>
                          <span>•</span>
                          <span>Uploaded {item.uploadedAt}</span>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="py-4 text-center">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        item.status === 'Published'
                          ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                          : item.status === 'Draft'
                          ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  {/* Price */}
                  <td className="py-4 text-center font-bold text-slate-800 dark:text-slate-200">
                    ৳{item.price}
                  </td>

                  {/* Sales */}
                  <td className="py-4 text-center font-bold text-slate-700 dark:text-slate-300">
                    {item.salesCount}
                  </td>

                  {/* Total Earnings */}
                  <td className="py-4 text-right font-black text-purple-600 dark:text-purple-400 text-sm">
                    ৳{item.earnings.toLocaleString('en-US')}
                  </td>

                  {/* Mandatory Action Buttons */}
                  <td className="py-4 text-right pr-2">
                    <div className="flex items-center justify-end gap-1.5">
                      {/* 1. View button */}
                      <Link
                        href={`/resources/${item.slug}`}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-purple-100 dark:hover:bg-purple-950/60 text-slate-700 dark:text-slate-300 hover:text-purple-600 flex items-center gap-1 font-semibold transition-colors"
                        title="View Preview"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">View</span>
                      </Link>

                      {/* 2. Initiate Sell / Toggle Sale Status */}
                      <button
                        onClick={() => toggleStatus(item.id)}
                        className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
                          item.status === 'Published'
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                            : 'border-slate-300 bg-slate-50 text-slate-600 hover:bg-slate-100'
                        }`}
                        title="Toggle Selling"
                      >
                        {item.status === 'Published' ? (
                          <>
                            <ToggleRight className="w-4 h-4 text-emerald-600" />
                            <span className="hidden md:inline">Selling</span>
                          </>
                        ) : (
                          <>
                            <ToggleLeft className="w-4 h-4 text-slate-400" />
                            <span className="hidden md:inline">Paused</span>
                          </>
                        )}
                      </button>

                      {/* Edit Price */}
                      <button
                        onClick={() => handleOpenPricing(item)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-purple-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        title="Set Price"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      {/* 3. Download original file */}
                      <button
                        onClick={() =>
                          alert(`Downloading original master file for "${item.title}"...`)
                        }
                        className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
                        title="Download Original"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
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
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Note Title
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. NSU MAT120 Calculus Full Syllabus Cheat Sheet"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D0B21] text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Course Code
              </label>
              <input
                type="text"
                required
                value={formData.courseCode}
                onChange={(e) => setFormData({ ...formData, courseCode: e.target.value })}
                placeholder="MAT120"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D0B21] text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Price (BDT ৳)
              </label>
              <input
                type="number"
                min="0"
                max="1000"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D0B21] text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Upload PDF File
            </label>
            <div className="p-5 rounded-2xl border-2 border-dashed border-purple-500/30 text-center cursor-pointer hover:border-purple-500 bg-slate-50 dark:bg-[#0D0B21]">
              <FileText className="w-7 h-7 text-purple-500 mx-auto mb-1" />
              <span className="text-xs font-bold text-slate-800 dark:text-white block">
                Choose PDF or Drop Here
              </span>
              <span className="text-[10px] text-slate-400">Up to 50MB</span>
            </div>
          </div>

          <Button type="submit" variant="primary" fullWidth size="lg">
            Publish to Store &amp; Marketplace
          </Button>
        </form>
      </Modal>

      {/* Pricing / Toggle Sell Modal */}
      <Modal
        isOpen={pricingModalOpen}
        onClose={() => setPricingModalOpen(false)}
        title="Set Price &amp; Sale Status"
        description={selectedResource?.title}
      >
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Note Price (BDT ৳)
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 font-bold text-purple-600">৳</span>
              <input
                type="number"
                min="0"
                max="1000"
                value={newPrice}
                onChange={(e) => setNewPrice(Number(e.target.value))}
                className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D0B21] text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>
          </div>

          <p className="text-[11px] text-slate-500">
            You will receive 90% of each sale paid directly to your linked bKash or Nagad wallet.
          </p>

          <Button variant="primary" fullWidth size="md" onClick={handleUpdatePrice}>
            Save New Price
          </Button>
        </div>
      </Modal>
    </div>
  );
};

