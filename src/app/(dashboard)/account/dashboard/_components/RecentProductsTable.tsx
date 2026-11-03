'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Eye } from 'lucide-react';
import { USER_UPLOADED_RESOURCES } from '@/constants/mockData';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';

export const RecentProductsTable: React.FC = () => {
  const { user } = useAuth();

  const initialProducts = React.useMemo(() => {
    if (user?.products && user.products.length > 0) {
      return user.products.map((p) => ({
        id: p.id,
        slug: p.title.toLowerCase().replace(/\s+/g, '-'),
        title: p.title,
        courseCode: p.dept.split('•')[1]?.trim() || 'CSE',
        university: p.dept.split('•')[0]?.trim() || user?.university || 'NSU',
        price: p.price,
        salesCount: p.salesCount ?? (p.reviews * 2),
        earnings: p.price * (p.salesCount ?? (p.reviews * 2)),
        status: (p.status || 'Published') as 'Published' | 'Draft' | 'Unlisted',
        docType: 'Notes' as const,
        uploadedAt: 'Active',
        downloads: (p.reviews * 3),
        rating: p.rating,
        thumbnailUrl:
          p.thumbnailUrl ||
          'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop&q=80',
      }));
    }
    return USER_UPLOADED_RESOURCES;
  }, [user]);

  const [products, setProducts] = useState(initialProducts);

  React.useEffect(() => {
    setProducts(initialProducts);
  }, [initialProducts]);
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
      thumbnailUrl:
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop&q=80',
    };

    setProducts([newProd, ...products]);
    setNewTitle('');
    setNewCode('');
    setIsModalOpen(false);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
      {/* Table Header and Add Product Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base sm:text-lg font-black text-[#0B1B3D] tracking-tight">
            Your Products
          </h3>
          <p className="text-xs text-slate-500">
            Notes currently listed in your student store
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#84CC16] hover:bg-[#65A30D] text-[#0B1B3D] text-xs font-black shadow-xs transition-all cursor-pointer active:scale-[0.98] w-full sm:w-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Responsive Table with horizontal scroll */}
      <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
        <table className="w-full text-left text-xs min-w-[540px]">
          <thead>
            <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[11px]">
              <th className="pb-3 pl-2">Resource</th>
              <th className="pb-3 text-center">Status</th>
              <th className="pb-3 text-center">Sales</th>
              <th className="pb-3 text-right">Price</th>
              <th className="pb-3 text-right pr-2">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-slate-50/80 transition-colors"
              >
                {/* Resource Info */}
                <td className="py-3.5 pl-2">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-slate-200 shrink-0">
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
                        className="font-bold text-[#003366] hover:text-[#002244] transition-colors line-clamp-1"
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
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      item.status === 'Published'
                        ? 'bg-lime-50 text-lime-800 border border-lime-200'
                        : 'bg-amber-50 text-amber-800 border border-amber-200'
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                {/* Sales count */}
                <td className="py-3.5 text-center font-bold text-slate-700">
                  {item.salesCount}
                </td>

                {/* Price in BDT */}
                <td className="py-3.5 text-right font-black text-[#0B1B3D] text-sm">
                  ৳{item.price}
                </td>

                {/* Actions */}
                <td className="py-3.5 text-right pr-2">
                  <Link
                    href={`/resources/${item.slug}`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-[#0B1B3D] hover:bg-slate-100 inline-flex transition-colors"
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
            <label className="text-xs font-bold text-[#0B1B3D]">
              Note Title
            </label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. CSE225 Data Structures Complete Final Review"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:border-[#0B1B3D] focus:ring-2 focus:ring-[#0B1B3D]/10 transition-all"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#0B1B3D]">
                Course Code
              </label>
              <input
                type="text"
                required
                value={newCode}
                onChange={(e) => setNewCode(e.target.value)}
                placeholder="CSE225"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:border-[#0B1B3D] focus:ring-2 focus:ring-[#0B1B3D]/10 transition-all"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#0B1B3D]">
                Price (BDT ৳)
              </label>
              <input
                type="number"
                min="0"
                max="1000"
                required
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:border-[#0B1B3D] focus:ring-2 focus:ring-[#0B1B3D]/10 transition-all"
              />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-lime-50 border border-lime-200 text-[11px] text-lime-900 font-medium">
            Your note will immediately be visible on Notoloop and in your store once published.
          </div>

          <Button type="submit" variant="primary" fullWidth size="md">
            Publish Resource Now
          </Button>
        </form>
      </Modal>
    </div>
  );
};
