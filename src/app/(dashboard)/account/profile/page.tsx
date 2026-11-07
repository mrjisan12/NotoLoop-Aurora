'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  User,
  School,
  BookOpen,
  Phone,
  Mail,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Store,
  Wallet,
  Sparkles,
  Save,
  Check,
  FileBadge2,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getProfileCompletion } from '@/lib/profileCompletion';
import {
  StudyLevel,
  STUDY_LEVEL_OPTIONS,
  getInstitutionsByLevel,
} from '@/constants/institutions';
import { SearchableInstitutionSelect } from '@/components/ui/SearchableInstitutionSelect';

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
];

export default function ProfileEditPage() {
  const router = useRouter();
  const { user, updateUser } = useAuth();

  // Student Basic Info
  const [name, setName] = useState(user?.name || '');
  const [email] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '+880 1712-345678');
  const [studyLevel, setStudyLevel] = useState<StudyLevel>('university');
  const [university, setUniversity] = useState(user?.university || 'North South University');
  const [department, setDepartment] = useState(user?.department || 'Computer Science & Engineering');
  const [year, setYear] = useState(user?.year || '2nd Year');
  const [studentId, setStudentId] = useState(user?.student_id_number || '2023-1-60-112');
  const [avatar, setAvatar] = useState(user?.avatarUrl || user?.avatar || AVATAR_PRESETS[0]);

  // Store & Study Hub Info
  const [storeName, setStoreName] = useState(
    user?.store_info?.name || user?.storeName || `${user?.name || 'Student'}'s Study Hub`
  );
  const [bio, setBio] = useState(
    user?.store_info?.bio ||
      (user?.has_store
        ? 'Verified Computer Science study guides, handwritten notes & past papers.'
        : '')
  );

  // Payout Wallet Info
  const [payoutMethod, setPayoutMethod] = useState<'bKash' | 'Nagad'>(
    (user?.store_info?.payout_method as any) || 'bKash'
  );
  const [payoutWallet, setPayoutWallet] = useState(
    user?.store_info?.payout_wallet || ''
  );

  // Feedback State
  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Compute live preview completion
  const previewUser = {
    ...(user || ({} as any)),
    name,
    email,
    phone,
    university,
    department,
    year,
    student_id_number: studentId,
    avatar,
    avatarUrl: avatar,
    storeName,
    has_store: true,
    store_info: {
      name: storeName,
      rating: user?.store_info?.rating || 4.9,
      reviews_count: user?.store_info?.reviews_count || 48,
      conversion_rate: user?.store_info?.conversion_rate || '11.8%',
      verified: true,
      bio,
      payout_method: payoutMethod,
      payout_wallet: payoutWallet,
    },
  };

  const completion = getProfileCompletion(previewUser);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    const willBeComplete = completion.percentage === 100;

    setTimeout(() => {
      updateUser({
        name,
        phone,
        university,
        department,
        year,
        student_id_number: studentId,
        avatar,
        avatarUrl: avatar,
        storeName,
        has_store: true,
        is_verified: willBeComplete,
        store_info: {
          name: storeName,
          rating: user?.store_info?.rating || 5.0,
          reviews_count: user?.store_info?.reviews_count || 12,
          conversion_rate: user?.store_info?.conversion_rate || '12.4%',
          verified: willBeComplete,
          bio,
          payout_method: payoutMethod,
          payout_wallet: payoutWallet,
        },
      });

      setIsSaving(false);
      setToastMessage(
        willBeComplete
          ? '🎉 Profile 100% complete! Your student store is now ACTIVE & APPROVED.'
          : 'Profile changes saved successfully!'
      );

      setTimeout(() => {
        setToastMessage(null);
        router.push('/account/dashboard');
      }, 1500);
    }, 700);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 p-4 rounded-2xl bg-[#003366] text-white border-2 border-[#84CC16] shadow-xl flex items-center gap-3 animate-in slide-in-from-top-4 duration-300">
          <Sparkles className="w-5 h-5 text-[#84CC16] shrink-0" />
          <p className="text-xs sm:text-sm font-bold">{toastMessage}</p>
        </div>
      )}

      {/* Top Breadcrumb & Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Link
          href="/account/dashboard"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#003366] transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-slate-400" />
          <span>Back to Dashboard</span>
        </Link>

        {completion.isComplete ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Complete • Verified &amp; Active</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800 border border-amber-200">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>Profile Incomplete ({completion.percentage}%) • Action Required</span>
          </span>
        )}
      </div>

      {/* Sticky Profile Completion Progress Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-black text-[#0B1B3D]">
              Profile Completion &amp; Store Approval
            </h2>
            <p className="text-xs text-slate-500">
              Complete 100% of your student &amp; study hub information to activate your store.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600">Completion:</span>
            <span className="text-lg font-black font-mono text-[#003366]">
              {completion.percentage}%
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              completion.isComplete
                ? 'bg-gradient-to-r from-[#84CC16] to-[#10B981]'
                : 'bg-gradient-to-r from-amber-400 to-[#84CC16]'
            }`}
            style={{ width: `${completion.percentage}%` }}
          />
        </div>

        {/* Live Pill Checklist */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 pt-1">
          {completion.items.map((item) => (
            <div
              key={item.id}
              className={`p-2 rounded-xl border text-center transition-all ${
                item.completed
                  ? 'bg-emerald-50/60 border-emerald-200 text-emerald-800'
                  : 'bg-slate-50 border-slate-200 text-slate-500'
              }`}
            >
              <div className="flex items-center justify-center gap-1 mb-0.5">
                {item.completed ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <div className="w-3.5 h-3.5 rounded-full border border-slate-400" />
                )}
                <span className="text-[10px] font-bold font-mono">
                  {item.badgeText}
                </span>
              </div>
              <p className="text-[11px] font-bold truncate">{item.title}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Profile Form */}
      <form onSubmit={handleSave} className="space-y-6">
        {/* Section 1: Academic & Student Identity */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0284C7] flex items-center justify-center">
              <School className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0B1B3D]">
                1. Student Academic Details
              </h3>
              <p className="text-xs text-slate-500">
                Official university credentials for student verification badge
              </p>
            </div>
          </div>

          {/* Avatar Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">
              Profile Photo / Avatar
            </label>
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#84CC16] shadow-sm shrink-0">
                <Image
                  src={avatar}
                  alt={name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-500 mb-2">
                  Choose a verified avatar preset or use your photo:
                </p>
                <div className="flex items-center gap-2 flex-wrap">
                  {AVATAR_PRESETS.map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAvatar(p)}
                      className={`relative w-9 h-9 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        avatar === p
                          ? 'border-[#003366] ring-2 ring-[#84CC16]'
                          : 'border-slate-200 hover:border-slate-400 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <Image
                        src={p}
                        alt={`Preset ${idx + 1}`}
                        fill
                        sizes="36px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Full Name *
              </label>
              <div className="relative flex items-center">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Tanvir Hasan"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
                />
              </div>
            </div>

            {/* University Email */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Student Email (Verified)
              </label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5" />
                <input
                  type="email"
                  disabled
                  value={email}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-500 cursor-not-allowed"
                />
              </div>
            </div>

            {/* Study Level Dropdown */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Study Level *
              </label>
              <select
                value={studyLevel}
                onChange={(e) => {
                  const newLevel = e.target.value as StudyLevel;
                  setStudyLevel(newLevel);
                  const topInst = getInstitutionsByLevel(newLevel)[0];
                  if (topInst) setUniversity(`${topInst.name} - ${topInst.shortName}`);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16] bg-white cursor-pointer"
              >
                {STUDY_LEVEL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label} ({opt.badge})
                  </option>
                ))}
              </select>
            </div>

            {/* University / Institution Searchable Dropdown */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-700">
                  {studyLevel === 'university'
                    ? 'University / Campus *'
                    : studyLevel === 'college'
                    ? 'College (HSC) *'
                    : studyLevel === 'school'
                    ? 'School (Secondary) *'
                    : 'School / Institution (English Medium) *'}
                </label>
                <span className="text-[10px] text-slate-400 font-medium">
                  Searchable
                </span>
              </div>
              <SearchableInstitutionSelect
                studyLevel={studyLevel}
                value={university}
                onChange={(val) => setUniversity(val)}
              />
            </div>

            {/* Department */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Department / Major *
              </label>
              <input
                type="text"
                required
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="e.g. Computer Science & Engineering"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
              />
            </div>

            {/* Academic Year */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Year / Semester Level *
              </label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16] bg-white cursor-pointer"
              >
                <option value="1st Year">1st Year (Freshman)</option>
                <option value="2nd Year">2nd Year (Sophomore)</option>
                <option value="3rd Year">3rd Year (Junior)</option>
                <option value="4th Year">4th Year (Senior)</option>
                <option value="Masters / Graduate">Masters / Graduate</option>
              </select>
            </div>

            {/* Student ID Number */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                University Student ID Number *
              </label>
              <div className="relative flex items-center">
                <FileBadge2 className="w-4 h-4 text-slate-400 absolute left-3.5" />
                <input
                  type="text"
                  required
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="e.g. 2023-1-60-112"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-mono font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
                />
              </div>
            </div>

            {/* Mobile Contact */}
            <div className="space-y-1.5 sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700">
                Mobile Phone Number (SMS Notifications &amp; Payout Security) *
              </label>
              <div className="relative flex items-center">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5" />
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 1712-345678"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Study Hub & Store Identity */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
            <div className="w-8 h-8 rounded-xl bg-lime-100 text-[#003366] flex items-center justify-center">
              <Store className="w-4 h-4 text-[#84CC16]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0B1B3D]">
                2. Study Hub &amp; Store Information
              </h3>
              <p className="text-xs text-slate-500">
                Your public study storefront where peers can discover and purchase your notes
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Store Name */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Store / Study Hub Name *
              </label>
              <input
                type="text"
                required
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                placeholder="e.g. Tanvir's CS Vault or Sarah's Study Hub"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
              />
            </div>

            {/* Store Bio */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Store Bio &amp; Note Specialization *
              </label>
              <textarea
                rows={3}
                required
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Describe the courses, past exam notes, formulas, and study sheets you share with classmates..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
              />
              <p className="text-[11px] text-slate-400">
                A good bio builds trust and increases note sales by 35%.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Instant Payout Wallet Setup */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0B1B3D]">
                3. Instant Payout Wallet (Required for Selling)
              </h3>
              <p className="text-xs text-slate-500">
                Earned funds from note purchases are automatically disbursed here within 24 hours
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Payout Provider */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Payout Provider *
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPayoutMethod('bKash')}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    payoutMethod === 'bKash'
                      ? 'border-[#E2136E] bg-pink-50/50 text-[#E2136E] ring-2 ring-[#E2136E]/20 shadow-2xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#E2136E]" />
                  <span>bKash Wallet</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPayoutMethod('Nagad')}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    payoutMethod === 'Nagad'
                      ? 'border-[#F7941D] bg-orange-50/50 text-[#F7941D] ring-2 ring-[#F7941D]/20 shadow-2xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#F7941D]" />
                  <span>Nagad Wallet</span>
                </button>
              </div>
            </div>

            {/* Wallet Number */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Wallet Mobile Number *
              </label>
              <input
                type="text"
                required
                value={payoutWallet}
                onChange={(e) => setPayoutWallet(e.target.value)}
                placeholder="e.g. 017xxxxxxxx"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
              />
            </div>
          </div>
        </div>

        {/* Save CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <Link
            href="/account/dashboard"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-bold text-center transition-colors"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={isSaving}
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md hover:shadow-emerald-500/20 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60"
          >
            {isSaving ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Save className="w-4 h-4 text-[#84CC16]" />
                <span>Save Changes &amp; Activate Account</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

