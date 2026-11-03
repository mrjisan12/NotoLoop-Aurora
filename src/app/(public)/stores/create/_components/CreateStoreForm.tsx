'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  Sparkles,
  School,
  Store,
} from 'lucide-react';
import { UNIVERSITIES } from '@/constants/mockData';
import { Button } from '@/components/ui/Button';

export const CreateStoreForm: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    storeName: "Sarah's Study Hub",
    username: 'sarah_cse',
    university: 'NSU',
    department: 'Computer Science',
    yearLevel: '3rd Year',
    bio: 'Making CSE less painful since 2024 🫡. Notes, guides and resources that actually help students score top grades.',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        router.push('/account/dashboard');
      }, 1500);
    }, 1200);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#0284C7] via-[#8BD81B] to-[#84CC16] text-[#0B1B3D] flex items-center justify-center mx-auto shadow-md">
            <Store className="w-6 h-6 text-[#0B1B3D]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0B1B3D] tracking-tight">
            Create Your Store
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            Turn your notes into income. Build your student brand and help thousands of peers study smarter.
          </p>
        </div>

        {isSuccess ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#22C55E] mx-auto flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-[#0B1B3D]">
              Your Store is Live!
            </h3>
            <p className="text-sm text-slate-500">
              Welcome to the Notoloop creator community. Opening your dashboard...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Store Name & Username */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#0B1B3D]">
                  Store Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.storeName}
                  onChange={(e) =>
                    setFormData({ ...formData, storeName: e.target.value })
                  }
                  placeholder="e.g. Sarah's Study Hub"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-[#0B1B3D] focus:ring-2 focus:ring-[#0B1B3D]/15 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#0B1B3D]">
                  Store Handle
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 text-xs text-slate-400 font-mono">
                    @
                  </span>
                  <input
                    type="text"
                    required
                    value={formData.username}
                    onChange={(e) =>
                      setFormData({ ...formData, username: e.target.value })
                    }
                    placeholder="sarah_cse"
                    className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-[#0B1B3D] focus:ring-2 focus:ring-[#0B1B3D]/15 font-mono transition-all"
                  />
                </div>
              </div>
            </div>

            {/* University & Department & Year */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#0B1B3D]">
                  University / Board
                </label>
                <select
                  value={formData.university}
                  onChange={(e) =>
                    setFormData({ ...formData, university: e.target.value })
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-[#0B1B3D] focus:ring-2 focus:ring-[#0B1B3D]/15 transition-all cursor-pointer"
                >
                  {UNIVERSITIES.map((uni) => (
                    <option key={uni.code} value={uni.code}>
                      {uni.fullName} ({uni.code})
                    </option>
                  ))}
                  <option value="A-Level">CAIE / Edexcel A-Level</option>
                  <option value="O-Level">CAIE / Edexcel O-Level</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#0B1B3D]">
                  Department
                </label>
                <input
                  type="text"
                  required
                  value={formData.department}
                  onChange={(e) =>
                    setFormData({ ...formData, department: e.target.value })
                  }
                  placeholder="Computer Science"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-[#0B1B3D] focus:ring-2 focus:ring-[#0B1B3D]/15 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#0B1B3D]">
                  Year / Standing
                </label>
                <select
                  value={formData.yearLevel}
                  onChange={(e) =>
                    setFormData({ ...formData, yearLevel: e.target.value })
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-900 focus:bg-white focus:outline-none focus:border-[#0B1B3D] focus:ring-2 focus:ring-[#0B1B3D]/15 transition-all cursor-pointer"
                >
                  <option value="1st Year">1st Year (Freshman)</option>
                  <option value="2nd Year">2nd Year (Sophomore)</option>
                  <option value="3rd Year">3rd Year (Junior)</option>
                  <option value="4th Year">4th Year (Senior)</option>
                  <option value="Graduate / Alumni">Graduate / Alumni</option>
                </select>
              </div>
            </div>

            {/* Bio */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#0B1B3D]">
                Store Bio &amp; Specialty
              </label>
              <textarea
                rows={3}
                required
                value={formData.bio}
                onChange={(e) =>
                  setFormData({ ...formData, bio: e.target.value })
                }
                placeholder="Tell students about your notes, solved question types, and course background..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-[#0B1B3D] focus:ring-2 focus:ring-[#0B1B3D]/15 transition-all resize-none"
              />
            </div>

            {/* Upload zones for Profile Photo & Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl border-2 border-dashed border-slate-300 hover:border-[#84CC16] text-center cursor-pointer transition-colors bg-slate-50 hover:bg-slate-50/80">
                <Upload className="w-6 h-6 text-[#0284C7] mx-auto mb-1.5" />
                <span className="text-xs font-bold text-[#0B1B3D] block">
                  Upload Profile Photo
                </span>
                <span className="text-[10px] text-slate-400">
                  Square JPG or PNG, max 5MB
                </span>
              </div>

              <div className="p-4 rounded-2xl border-2 border-dashed border-slate-300 hover:border-[#84CC16] text-center cursor-pointer transition-colors bg-slate-50 hover:bg-slate-50/80">
                <ImageIcon className="w-6 h-6 text-[#84CC16] mx-auto mb-1.5" />
                <span className="text-xs font-bold text-[#0B1B3D] block">
                  Upload Store Banner
                </span>
                <span className="text-[10px] text-slate-400">
                  1200x400 Recommended
                </span>
              </div>
            </div>

            {/* Terms notice */}
            <div className="p-3.5 rounded-xl bg-lime-50/70 border border-lime-200/80 text-[11px] text-slate-700 flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
              <span>
                By opening a store, you retain copyright to your original work and agree to Notoloop&apos;s academic integrity terms.
              </span>
            </div>

            {/* Submit button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={isSubmitting}
            >
              Create My Store
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};
