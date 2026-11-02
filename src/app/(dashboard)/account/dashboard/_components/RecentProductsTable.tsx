'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, ExternalLink, MoreVertical, Eye, Download, Check } from 'lucide-react';
import { USER_UPLOADED_RESOURCES } from '@/constants/mockData';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

export const RecentProductsTable: React.FC = () => {
  const [products, setProducts] = useState(USER_UPLOADED_RESOURCES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newPrice, setNewPrice] = useState('99');

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    const newProd = {
      id: `upl-${Date.now()}`,
      slug: newTitle.toLowerCase().replace(/\s+/g, '-'),
      title: newTitle,
      courseCode: newCode || 'CSE',
      university: 'NSU',
      price: Number(newPrice),
      salesCount: 0,
      earnings: 0,
      status: 'Published' as const,
      docType: 'Notes' as const,
      uploadedAt: 'Just now',
      downloads: 0,
      rating: 5.0,
      thumbnailUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop&q=80',
    };

    setProducts([newProd, ...products]);
    setNewTitle('');
    setNewCode('');
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-[#13112c] border border-slate-200/90 dark:border-purple-900/30 shadow-sm space-y-4">
      {/* Table Header and Add Product Button */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
            Your Products
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Notes currently listed in your student store
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-600/30 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
              <th className="pb-3 pl-2">Resource</th>
              <th className="pb-3 text-center">Status</th>
              <th className="pb-3 text-center">Sales</th>
              <th className="pb-3 text-right">Price</th>
              <th className="pb-3 text-right pr-2">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {products.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-slate-50/80 dark:hover:bg-purple-950/20 transition-colors"
              >
                {/* Resource Info */}
                <td className="py-3.5 pl-2">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shrink-0">
                      <Image
                        src={item.thumbnailUrl}
                        alt={item.title}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <Link
                        href={`/resources/${item.slug}`}
                        className="font-bold text-slate-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 transition-colors line-clamp-1"
                      >
                        {item.title}
                      </Link>
                      <span className="text-[11px] text-slate-400">
                        {item.university} • {item.courseCode}
                      </span>
                    </div>
                  </div>
                </td>

                {/* Status Badge */}
                <td className="py-3.5 text-center">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${item.status === 'Published'
                        ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                        : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
                      }`}
                  >
                    {item.status}
                  </span>
                </td>

                {/* Sales count */}
                <td className="py-3.5 text-center font-bold text-slate-700 dark:text-slate-300">
                  {item.salesCount}
                </td>

                {/* Price in BDT */}
                <td className="py-3.5 text-right font-black text-purple-600 dark:text-purple-400 text-sm">
                  ৳{item.price}
                </td>

                {/* Actions */}
                <td className="py-3.5 text-right pr-2">
                  <Link
                    href={`/resources/${item.slug}`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-950/40 inline-flex transition-colors"
                    title="View Resource"
                  >
                    <Eye className="w-4 h-4" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Product Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Study Resource"
        description="Publish handwritten notes, slides, or formula sheets to your student store."
      >
        <form onSubmit={handleAddProduct} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Note Title
            </label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. CSE225 Data Structures Complete Final Review"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D0B21] text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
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
                value={newCode}
                onChange={(e) => setNewCode(e.target.value)}
                placeholder="CSE225"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D0B21] text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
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
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D0B21] text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-purple-50 dark:bg-[#181538] border border-purple-200 dark:border-purple-500/20 text-[11px] text-slate-600 dark:text-slate-300">
            Your note will immediately be visible on NotoLoop and in your store once published.
          </div>

          <Button type="submit" variant="primary" fullWidth size="md">
            Publish Resource Now
          </Button>
        </form>
      </Modal>
    </div>
  );
};

