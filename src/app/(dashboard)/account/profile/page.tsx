'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  User,
  School,
  Store,
  Wallet,
  Landmark,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Save,
  Check,
  ExternalLink,
  Edit3,
  Building2,
  Phone,
  Mail,
  Lock,
  Upload,
  Camera,
  GraduationCap,
  AtSign,
  Trash2,
  AlertTriangle,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { resolveMediaUrl } from '@/lib/apiConfig';
import {
  useGetMyProfileQuery,
  useSetupMyStoreMutation,
  useToggleStoreVisibilityMutation,
  useUpdateMyPayoutMutation,
  useUpdateMyProfileMutation,
  useUploadMyAvatarMutation,
  useUploadMyStoreBannerMutation,
} from '@/store/api/endpoints';
import { setAuthUser } from '@/store/authSlice';
import { useAppDispatch } from '@/store/hooks';
import {
  StudyLevel,
  STUDY_LEVEL_OPTIONS,
  getInstitutionsByLevel,
} from '@/constants/institutions';
import { SearchableInstitutionSelect } from '@/components/ui/SearchableInstitutionSelect';
import { DEFAULT_AVATAR_URL } from '@/lib/defaultAvatar';

const BANGLADESH_BANKS = [
  'BRAC Bank',
  'Dutch-Bangla Bank (DBBL)',
  'The City Bank',
  'Eastern Bank (EBL)',
  'Islami Bank Bangladesh',
  'Sonali Bank',
  'Prime Bank',
  'United Commercial Bank (UCB)',
  'Mutual Trust Bank (MTB)',
  'Southeast Bank',
  'Dhaka Bank',
  'Standard Chartered Bangladesh',
  'HSBC Bangladesh',
  'Bank Asia',
  'Trust Bank',
  'Pubali Bank',
  'Al-Arafah Islami Bank',
  'Other Commercial Bank',
];

const BANGLADESH_DISTRICTS = [
  'Tangail',
  'Dhaka',
  'Chittagong',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barisal',
  'Rangpur',
  'Mymensingh',
  'Comilla',
  'Gazipur',
  'Narayanganj',
  'Bogra',
  'Jessore',
  'Cox\'s Bazar',
  'Faridpur',
  'Pabna',
  'Dinajpur',
  'Kushtia',
  'Jamalpur',
];

export default function ProfileEditPage() {
  const router = useRouter();
  const { user, isLoggedIn } = useAuth();
  const dispatch = useAppDispatch();
  const { data: liveProfileDetail } = useGetMyProfileQuery(undefined, {
    skip: !isLoggedIn,
  });
  const [updateMyProfile] = useUpdateMyProfileMutation();
  const [uploadMyAvatar] = useUploadMyAvatarMutation();
  const [uploadMyStoreBanner, { isLoading: isUploadingBanner }] =
    useUploadMyStoreBannerMutation();
  const [updateMyPayout] = useUpdateMyPayoutMutation();
  const [setupMyStore] = useSetupMyStoreMutation();
  const [toggleStoreVisibility, { isLoading: isTogglingVisibility }] =
    useToggleStoreVisibilityMutation();

  // Active Wizard Step (1 to 6)
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(2);

  // Step 2: Profile Information & Step 3: Academic Details
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [studyLevel, setStudyLevel] = useState<StudyLevel>(
    user?.study_level || 'university'
  );
  const [university, setUniversity] = useState(user?.university || '');
  const [department, setDepartment] = useState(user?.department || '');
  const [year, setYear] = useState(user?.year || '');
  const [avatar, setAvatar] = useState(user?.avatarUrl || user?.avatar || DEFAULT_AVATAR_URL);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);
  const [storeBannerUrl, setStoreBannerUrl] = useState<string | null>(
    resolveMediaUrl(liveProfileDetail?.profile?.store_banner_url)
  );
  const [bannerUploadError, setBannerUploadError] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const syncedUserIdRef = useRef<number | string | null>(null);

  React.useEffect(() => {
    const apiUser = liveProfileDetail?.user;
    const apiProfile = liveProfileDetail?.profile;

    if (apiUser && apiProfile) {
      if (syncedUserIdRef.current !== `api-${apiUser.id}`) {
        syncedUserIdRef.current = `api-${apiUser.id}`;
        setName(apiUser.full_name || '');
        setEmail(apiUser.email || '');
        setPhone(apiUser.phone_no || '');
        if (apiProfile.study_level) {
          setStudyLevel(apiProfile.study_level as StudyLevel);
        }
        setUniversity(apiProfile.institution_name || '');
        setDepartment(apiProfile.department || '');
        setYear(apiProfile.academic_year || '');
        setStoreName(apiProfile.store_name || '');
        setStoreUsername(apiProfile.store_slug || '');
        setBio(apiProfile.store_bio || apiProfile.bio || '');
        setFocusCourses(apiProfile.focus_courses || '');
        if (
          apiProfile.payout_method === 'bKash' ||
          apiProfile.payout_method === 'Nagad' ||
          apiProfile.payout_method === 'Bank Account'
        ) {
          setPayoutMethod(apiProfile.payout_method);
        }
        if (apiProfile.payout_method === 'bKash') {
          setBKashNumber(apiProfile.payout_wallet || '');
        } else if (apiProfile.payout_method === 'Nagad') {
          setNagadNumber(apiProfile.payout_wallet || '');
        } else if (apiProfile.payout_method === 'Bank Account') {
          setBankAccountName(apiProfile.bank_account_name || '');
          setBankAccountNumber(apiProfile.bank_account_number || '');
          setBankName(apiProfile.bank_name || '');
          setDistrictName(apiProfile.bank_district || '');
          setBranchName(apiProfile.bank_branch || '');
          setBankPhoneNumber(apiProfile.bank_phone || '');
        }
      }
      const liveAvatar = resolveMediaUrl(apiProfile.avatar_url);
      if (liveAvatar) {
        setAvatar(liveAvatar);
      }
      const liveBanner = resolveMediaUrl(apiProfile.store_banner_url);
      if (liveBanner) {
        setStoreBannerUrl(liveBanner);
      }
      return;
    }

    if (user && syncedUserIdRef.current === null) {
      syncedUserIdRef.current = `ctx-${user.id}`;
      setName(user.name || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
      if (user.study_level) setStudyLevel(user.study_level);
      if (user.university) setUniversity(user.university);
      if (user.department) setDepartment(user.department);
      if (user.year) setYear(user.year);
      if (user.avatarUrl || user.avatar) setAvatar(user.avatarUrl || user.avatar || DEFAULT_AVATAR_URL);
    }
  }, [liveProfileDetail, user]);

  const handleBannerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setBannerUploadError('Please select a valid image file (PNG, JPG, WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setBannerUploadError('Banner image size must be less than 5MB.');
      return;
    }
    setBannerUploadError(null);
    try {
      const formData = new FormData();
      formData.append('banner', file);
      const res = await uploadMyStoreBanner(formData).unwrap();
      const uploadedUrl =
        resolveMediaUrl(res.data.url) ||
        resolveMediaUrl(res.data.profile.store_banner_url);
      if (uploadedUrl) {
        setStoreBannerUrl(uploadedUrl);
      }
      setToastMessage('Store background photo uploaded!');
      setTimeout(() => setToastMessage(null), 2500);
    } catch (err) {
      const apiErr = err as { data?: { message?: string } };
      setBannerUploadError(apiErr?.data?.message || 'Unable to upload banner right now.');
    }
  };

  const handleStudyLevelChange = (newLevel: StudyLevel) => {
    setStudyLevel(newLevel);
    const topInst = getInstitutionsByLevel(newLevel)[0];
    if (topInst) {
      setUniversity(`${topInst.name} - ${topInst.shortName}`);
    } else {
      setUniversity('');
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (PNG, JPG, WebP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Image size must be less than 5MB.');
      return;
    }

    setUploadError(null);
    try {
      const formData = new FormData();
      formData.append('avatar', file);
      const res = await uploadMyAvatar(formData).unwrap();
      const uploadedUrl = resolveMediaUrl(res.data.url) || resolveMediaUrl(res.data.profile.avatar_url);
      if (uploadedUrl) {
        setAvatar(uploadedUrl);
      }
      setToastMessage('Profile photo uploaded successfully!');
      setTimeout(() => setToastMessage(null), 2500);
    } catch (err) {
      const apiErr = err as { data?: { message?: string } };
      setUploadError(apiErr?.data?.message || 'Unable to upload image right now.');
    }
  };

  // Step 4: Store Information (blank when user hasn't configured store yet)
  const [storeName, setStoreName] = useState(
    user?.store_info?.name || (user?.has_store ? user?.storeName || '' : '')
  );
  const [storeUsername, setStoreUsername] = useState(
    user?.has_store || user?.store_info?.name ? user?.username || '' : ''
  );
  const [bio, setBio] = useState(user?.store_info?.bio || '');
  const [focusCourses, setFocusCourses] = useState(
    user?.has_store ? 'CSE110, MAT120, PHY107, ENG102' : ''
  );

  // Step 5: Receiving Payment Account (bKash | Nagad | Bank Account)
  const [payoutMethod, setPayoutMethod] = useState<'bKash' | 'Nagad' | 'Bank Account'>(
    (user?.store_info?.payout_method as 'bKash' | 'Nagad' | 'Bank Account' | undefined) || 'bKash'
  );
  const [bKashNumber, setBKashNumber] = useState(
    user?.store_info?.payout_method === 'bKash' ? user?.store_info?.payout_wallet || '' : ''
  );
  const [nagadNumber, setNagadNumber] = useState(
    user?.store_info?.payout_method === 'Nagad' ? user?.store_info?.payout_wallet || '' : ''
  );

  // Bank Account Specific Details
  const [bankAccountName, setBankAccountName] = useState(
    user?.store_info?.bank_account?.account_name || ''
  );
  const [bankAccountNumber, setBankAccountNumber] = useState(
    user?.store_info?.bank_account?.account_number || ''
  );
  const [bankName, setBankName] = useState(
    user?.store_info?.bank_account?.bank_name || ''
  );
  const [districtName, setDistrictName] = useState(
    user?.store_info?.bank_account?.district_name || ''
  );
  const [branchName, setBranchName] = useState(
    user?.store_info?.bank_account?.branch_name || ''
  );
  const [bankPhoneNumber, setBankPhoneNumber] = useState(
    user?.store_info?.bank_account?.phone_number || ''
  );

  // UI & Feedback States
  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Step Validations
  const isStep1Done = true; // Registration complete
  const isStep2Done = Boolean(avatar.trim() && name.trim() && email.includes('@') && phone.trim());
  const isStep3Done = Boolean(university.trim() && department.trim() && year.trim());
  const isStep4Done = Boolean(storeName.trim() && storeUsername.trim() && bio.trim());
  const isStep5Done = Boolean(
    payoutMethod === 'bKash'
      ? bKashNumber.trim().length >= 11
      : payoutMethod === 'Nagad'
        ? nagadNumber.trim().length >= 11
        : bankAccountName.trim() && bankAccountNumber.trim() && bankName.trim() && branchName.trim()
  );

  // Calculate live progress percentage
  let progressPoints = 20; // 20% for Step 1 (Registration)
  if (isStep2Done) progressPoints += 20;
  if (isStep3Done) progressPoints += 20;
  if (isStep4Done) progressPoints += 20;
  if (isStep5Done) progressPoints += 20;

  const handleFinalSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSaving(true);

    const matchedInst = getInstitutionsByLevel(studyLevel).find(
      (inst) => `${inst.name} - ${inst.shortName}` === university || inst.name === university
    );

    try {
      await updateMyProfile({
        full_name: name.trim(),
        phone_no: (payoutMethod === 'Bank Account' ? bankPhoneNumber : phone).trim(),
        study_level: studyLevel,
        institution_slug: matchedInst?.shortName?.toLowerCase(),
        department: department.trim(),
        academic_year: year.trim(),
      }).unwrap();

      if (payoutMethod === 'Bank Account' && bankAccountNumber.trim()) {
        await updateMyPayout({
          payout_method: 'Bank Account',
          bank_account_name: bankAccountName.trim(),
          bank_account_number: bankAccountNumber.trim(),
          bank_name: bankName.trim(),
          bank_district: districtName.trim() || undefined,
          bank_branch: branchName.trim(),
          bank_phone: bankPhoneNumber.trim(),
        }).unwrap();
      } else if ((payoutMethod === 'bKash' && bKashNumber.trim()) || (payoutMethod === 'Nagad' && nagadNumber.trim())) {
        await updateMyPayout({
          payout_method: payoutMethod,
          payout_wallet: (payoutMethod === 'bKash' ? bKashNumber : nagadNumber).trim(),
        }).unwrap();
      }

      if (storeName.trim() && storeUsername.trim()) {
        const storeRes = await setupMyStore({
          store_name: storeName.trim(),
          username: storeUsername.trim().toLowerCase(),
          bio: bio.trim(),
          focus_courses: focusCourses.trim() || undefined,
        }).unwrap();
        if (storeRes.data?.user) {
          dispatch(setAuthUser(storeRes.data.user));
        }
      }

      setToastMessage('Profile saved! Your student & store status has been updated.');
      setTimeout(() => {
        setToastMessage(null);
        router.push('/account/dashboard');
      }, 1200);
    } catch (err) {
      const apiErr = err as { data?: { message?: string; detail?: string } };
      setToastMessage(
        apiErr?.data?.message || apiErr?.data?.detail || 'Could not save all profile changes.'
      );
      setTimeout(() => setToastMessage(null), 4000);
    } finally {
      setIsSaving(false);
    }
  };

  const stepsList: Array<{
    step: 1 | 2 | 3 | 4 | 5 | 6;
    title: string;
    shortTitle: string;
    isCompleted: boolean;
    badge: string;
  }> = [
    {
      step: 1,
      title: 'Registration Complete',
      shortTitle: 'Registration',
      isCompleted: isStep1Done,
      badge: isStep1Done ? 'Done ✓' : 'Pending',
    },
    {
      step: 2,
      title: 'Profile Information',
      shortTitle: 'Profile Info',
      isCompleted: isStep2Done,
      badge: isStep2Done ? 'Done ✓' : 'Pending',
    },
    {
      step: 3,
      title: 'Student Academic Details',
      shortTitle: 'Academic Details',
      isCompleted: isStep3Done,
      badge: isStep3Done ? 'Done ✓' : 'Pending',
    },
    {
      step: 4,
      title: 'Store Information',
      shortTitle: 'Store Info',
      isCompleted: isStep4Done,
      badge: isStep4Done ? 'Done ✓' : 'Pending',
    },
    {
      step: 5,
      title: 'Receiving Payment Account',
      shortTitle: 'Payment Account',
      isCompleted: isStep5Done,
      badge: isStep5Done ? 'Done ✓' : 'Pending',
    },
    {
      step: 6,
      title: 'Review & Activate',
      shortTitle: 'Review & Submit',
      isCompleted: progressPoints === 100,
      badge: progressPoints === 100 ? '100% Active' : 'Incomplete',
    },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16 animate-in fade-in duration-200">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 p-4 rounded-2xl bg-[#003366] text-white border-2 border-[#84CC16] shadow-2xl flex items-center gap-3 animate-in slide-in-from-top-4 duration-300">
          <Sparkles className="w-5 h-5 text-[#84CC16] shrink-0" />
          <p className="text-xs sm:text-sm font-bold">{toastMessage}</p>
        </div>
      )}

      {/* Top Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Link
          href="/account/dashboard"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#003366] transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-slate-400" />
          <span>Back to Dashboard</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {liveProfileDetail?.profile?.has_store && (
            <button
              type="button"
              disabled={isTogglingVisibility}
              onClick={async () => {
                const nextPublished = !(liveProfileDetail.profile?.is_store_published ?? true);
                const res = await toggleStoreVisibility({ is_store_published: nextPublished }).unwrap();
                if (res.data?.user) dispatch(setAuthUser(res.data.user));
                setToastMessage(
                  nextPublished ? 'Storefront is now public!' : 'Storefront unpublished from public view.'
                );
                setTimeout(() => setToastMessage(null), 2500);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                liveProfileDetail.profile.is_store_published
                  ? 'bg-sky-50 text-sky-800 border-sky-200 hover:bg-sky-100'
                  : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
              }`}
            >
              <span>
                {liveProfileDetail.profile.is_store_published ? 'Store: Published' : 'Store: Unpublished'}
              </span>
            </button>
          )}
          {(liveProfileDetail?.profile_completion?.percentage ?? progressPoints) === 100 ? (
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200 shadow-2xs">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Profile Complete • Verified Seller</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800 border border-amber-200">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>Profile {progressPoints}% Complete • Action Required</span>
          </span>
        )}
        </div>
      </div>

      {/* Title & Upwork-style Overview */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-black text-[#0B1B3D] tracking-tight">
          Complete Your Student &amp; Seller Profile
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Set up your profile details, academic credentials, study hub, and receiving payment account in 6 easy steps to get 100% approved.
        </p>
      </div>

      {/* Upwork Workflow: 6-Step Stepper Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-slate-600">
            Step <strong className="text-[#003366]">{currentStep}</strong> of 6 —{' '}
            <span className="text-slate-800 font-extrabold">{stepsList[currentStep - 1].title}</span>
          </span>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-3 text-[11px] font-bold">
              <span className="inline-flex items-center gap-1 text-emerald-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> Completed
              </span>
              <span className="inline-flex items-center gap-1 text-rose-700">
                <span className="w-2 h-2 rounded-full bg-rose-500" /> Incomplete
              </span>
            </span>
            <span className="font-extrabold font-mono text-sm text-[#003366]">
              {progressPoints}% Completed
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
          <div
            className="h-full rounded-full transition-all duration-500 bg-gradient-to-r from-[#84CC16] via-[#10B981] to-[#009CD4]"
            style={{ width: `${progressPoints}%` }}
          />
        </div>

        {/* Upwork Stepper Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-1">
          {stepsList.map((s) => {
            const isActive = currentStep === s.step;
            const isCompleted = s.isCompleted;

            return (
              <button
                key={s.step}
                type="button"
                onClick={() => setCurrentStep(s.step)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer relative group ${isActive
                  ? isCompleted
                    ? 'border-emerald-500 bg-[#003366] text-white shadow-md ring-2 ring-emerald-400/50'
                    : 'border-rose-500 bg-[#003366] text-white shadow-md ring-2 ring-rose-400/50'
                  : isCompleted
                    ? 'border-emerald-300 bg-emerald-50/80 hover:bg-emerald-100/70 text-emerald-950'
                    : 'border-rose-300 bg-rose-50/80 hover:bg-rose-100/70 text-rose-950'
                  }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span
                    className={`w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center shrink-0 ${isActive
                      ? isCompleted
                        ? 'bg-emerald-500 text-white'
                        : 'bg-rose-500 text-white'
                      : isCompleted
                        ? 'bg-emerald-600 text-white'
                        : 'bg-rose-600 text-white'
                      }`}
                  >
                    {isCompleted ? <Check className="w-3 h-3 stroke-[3]" /> : s.step}
                  </span>

                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.2 rounded-md border ${isActive
                      ? isCompleted
                        ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/40'
                        : 'bg-rose-500/25 text-rose-200 border-rose-400/40'
                      : isCompleted
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                        : 'bg-rose-100 text-rose-800 border-rose-200'
                      }`}
                  >
                    {s.badge}
                  </span>
                </div>

                <div className="text-xs font-bold truncate leading-tight">
                  {s.step}. {s.shortTitle}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Step Form Container */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
        {/* ======================================================== */}
        {/* STEP 1: Registration Complete ( tik mark )               */}
        {/* ======================================================== */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-black text-[#0B1B3D]">
                    1. Registration Complete
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                    <Check className="w-3 h-3 stroke-[3]" />
                    <span>Verified</span>
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Your student account registration on NoteLoop is verified and secured.
                </p>
              </div>
            </div>

            {/* Registration Summary Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-50/70 via-white to-lime-50/40 border border-emerald-200/80 shadow-2xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center font-black text-xl shadow-md">
                  ✓
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-emerald-950">
                    Account Registered &amp; Verified
                  </h3>
                  <p className="text-xs text-emerald-800/80">
                    Student email confirmed: <strong className="font-mono text-emerald-900">{email}</strong>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-white border border-emerald-200/60">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Status</span>
                  <span className="text-xs font-black text-emerald-700 flex items-center gap-1 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Email Verified</span>
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white border border-emerald-200/60">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Account Role</span>
                  <span className="text-xs font-black text-[#003366] mt-0.5 block">
                    Student &amp; Resource Creator
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white border border-emerald-200/60">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Security PIN</span>
                  <span className="text-xs font-black text-emerald-700 flex items-center gap-1 mt-0.5">
                    <Lock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Protected</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-[#84CC16] shrink-0" />
              <span>
                <strong>Next Step:</strong> Complete your Profile Information, Academic Details, and Store Information to activate your public study hub and receiving account.
              </span>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-end pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="px-6 py-2.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold inline-flex items-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Continue to Profile Information</span>
                <ArrowRight className="w-4 h-4 text-[#84CC16]" />
              </button>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* STEP 2: Profile Information                              */}
        {/* ======================================================== */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-2xl bg-sky-50 text-[#0284C7] flex items-center justify-center shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0B1B3D]">
                  2. Profile Information
                </h2>
                <p className="text-xs text-slate-500">
                  Your profile photo, full name, verified email, and contact phone number.
                </p>
              </div>
            </div>

            {/* Profile Photo / Avatar Upload Section */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-800">
                  Profile Photo / Avatar
                </label>
                <p className="text-[11px] text-slate-500">
                  Upload your real profile picture or select a verified avatar preset to build buyer trust.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                {/* Photo Preview */}
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#003366] shadow-sm bg-white shrink-0 group">
                  <Image
                    src={avatar}
                    alt={name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer text-white"
                  >
                    <Camera className="w-5 h-5" />
                  </div>
                </div>

                {/* Upload Controls & File Input */}
                <div className="flex-1 space-y-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/jpg,image/webp"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />

                  <div className="flex items-center gap-2.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-xs font-bold text-[#003366] inline-flex items-center gap-2 shadow-2xs hover:border-[#003366] transition-all cursor-pointer"
                    >
                      <Upload className="w-4 h-4 text-[#84CC16]" />
                      <span>Upload New Photo</span>
                    </button>

                    {avatar !== DEFAULT_AVATAR_URL && (
                      <button
                        type="button"
                        onClick={() => {
                          setAvatar(DEFAULT_AVATAR_URL);
                          if (fileInputRef.current) fileInputRef.current.value = '';
                        }}
                        className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-red-50 hover:text-red-600 text-xs font-semibold text-slate-600 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>

                  <p className="text-[11px] text-slate-400">
                    Supports JPG, PNG, or WebP. Max file size: 5MB.
                  </p>

                  {uploadError && (
                    <p className="text-xs font-semibold text-red-600">
                      {uploadError}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Personal Identity & Contact Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="space-y-1.5 sm:col-span-2">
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
                    placeholder="e.g. Sarah Tasnim"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
                  />
                </div>
              </div>

              {/* Student Email */}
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

              {/* Phone Number */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  Phone Number *
                </label>
                <div className="relative flex items-center">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5" />
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01757436740"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
                  />
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Registration</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="px-6 py-2.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold inline-flex items-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Save &amp; Continue to Academic Details</span>
                <ArrowRight className="w-4 h-4 text-[#84CC16]" />
              </button>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* STEP 3: Student Academic Details                         */}
        {/* ======================================================== */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#0284C7] flex items-center justify-center shrink-0">
                <School className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0B1B3D]">
                  3. Student Academic Details
                </h2>
                <p className="text-xs text-slate-500">
                  Official institution credentials for verified campus scholar status.
                </p>
              </div>
            </div>

            {/* Academic Information Form */}
            <div className="space-y-4">
              {/* Study Level & University / Institution Row (Same logic and layout as Signup) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 1. Study Level Dropdown */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">
                    Study Level *
                  </label>
                  <div className="relative flex items-center">
                    <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                    <select
                      value={studyLevel}
                      onChange={(e) => handleStudyLevelChange(e.target.value as StudyLevel)}
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#84CC16] cursor-pointer"
                    >
                      {STUDY_LEVEL_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 2. University / Institution (Searchable Dropdown dynamically loaded based on Study Level) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-slate-700">
                      {studyLevel === 'university'
                        ? 'University / Campus *'
                        : studyLevel === 'college'
                          ? 'College (HSC) *'
                          : studyLevel === 'school'
                            ? 'School (Secondary) *'
                            : 'Institution (English Medium) *'}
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
              </div>

              {/* Department & Year */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Profile Info</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentStep(4)}
                className="px-6 py-2.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold inline-flex items-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Save &amp; Continue to Store Info</span>
                <ArrowRight className="w-4 h-4 text-[#84CC16]" />
              </button>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* STEP 4: Store Information                                */}
        {/* ======================================================== */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-2xl bg-lime-100 text-[#003366] flex items-center justify-center shrink-0">
                <Store className="w-5 h-5 text-[#84CC16]" />
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0B1B3D]">
                  4. Store Information
                </h2>
                <p className="text-xs text-slate-500">
                  Set up your public student study hub where peers discover and purchase your notes.
                </p>
              </div>
            </div>

            <div
              className={`p-3.5 rounded-2xl border text-xs flex items-start gap-2.5 ${
                isStep4Done
                  ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              {isStep4Done ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              )}
              <span className="leading-relaxed">
                {isStep4Done ? (
                  <>
                    <strong>Store Details Ready:</strong> Completing and saving your Store Information unlocks uploading, buying, and selling notes across NotoLoop.
                  </>
                ) : (
                  <>
                    <strong>Store Setup Required:</strong> Until you complete this Store Information section, you cannot upload, buy, or sell any notes on NotoLoop. Fill in your Store Name, Handle, and Bio below to activate marketplace access.
                  </>
                )}
              </span>
            </div>

            <div className="space-y-4">
              {/* Store Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  Store Name *
                </label>
                <input
                  type="text"
                  required
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder="e.g. Sarah's Study Hub or Tanvir's CS Vault"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
                />
              </div>

              {/* Store Username / Handle */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-slate-700">
                    Store Username / Handle *
                  </label>
                  <span className="text-[11px] font-mono text-slate-400">
                    notoloop.com/stores/{storeUsername || 'username'}
                  </span>
                </div>
                <div className="relative flex items-center">
                  <AtSign className="w-4 h-4 text-slate-400 absolute left-3.5" />
                  <input
                    type="text"
                    required
                    value={storeUsername}
                    onChange={(e) => {
                      const sanitized = e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, '');
                      setStoreUsername(sanitized);
                    }}
                    placeholder="e.g. sarah_cse"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
                  />
                </div>
                <p className="text-[11px] text-slate-400">
                  Choose a unique handle for your store URL (letters, numbers, underscores).
                </p>
              </div>

              {/* Store Bio */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  Store Bio *
                </label>
                <textarea
                  rows={3}
                  required
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Describe your course notes, formulas, midterm solves, and cheat sheets..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
                />
                <p className="text-[11px] text-slate-400">
                  A comprehensive bio boosts buyer trust and profile ranking by 35%.
                </p>
              </div>

              {/* Focus Courses */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  Top Course Codes / Focus Subjects
                </label>
                <input
                  type="text"
                  value={focusCourses}
                  onChange={(e) => setFocusCourses(e.target.value)}
                  placeholder="e.g. CSE110, MAT120, PHY107, A-Level Physics"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
                />
              </div>

              {/* Public Store Preview Card */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-600">Public Storefront Preview:</span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    Active &amp; Shareable
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200/80">
                  <Store className="w-4 h-4 text-[#84CC16]" />
                  <span className="font-mono text-xs text-[#003366] font-bold truncate">
                    notoloop.com/stores/{storeUsername || 'sarah_cse'}
                  </span>
                  <Link
                    href={`/stores/${storeUsername || 'sarah_cse'}`}
                    target="_blank"
                    className="ml-auto text-[11px] font-bold text-[#009CD4] hover:underline flex items-center gap-1"
                  >
                    <span>View</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              {/* Optional Store Background Photo */}
              <div className="md:col-span-2 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Store Background Photo (Optional)
                    </label>
                    <p className="text-[11px] text-slate-500">
                      If not uploaded, NotoLoop uses a clean default gradient background on your store page.
                    </p>
                  </div>
                  <div>
                    <input
                      ref={bannerInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleBannerUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={isUploadingBanner}
                      onClick={() => bannerInputRef.current?.click()}
                      className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-xs font-bold text-[#003366] inline-flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer disabled:opacity-60"
                    >
                      <Upload className="w-3.5 h-3.5 text-[#84CC16]" />
                      <span>{isUploadingBanner ? 'Uploading...' : 'Upload Background'}</span>
                    </button>
                  </div>
                </div>

                <div className="relative h-24 w-full rounded-xl overflow-hidden border border-slate-200 bg-gradient-to-r from-slate-100 via-sky-50 to-emerald-50 flex items-center justify-center">
                  {storeBannerUrl || liveProfileDetail?.profile?.store_banner_url ? (
                    <Image
                      src={
                        storeBannerUrl ||
                        resolveMediaUrl(liveProfileDetail?.profile?.store_banner_url) ||
                        ''
                      }
                      alt="Store background preview"
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  ) : (
                    <span className="text-[11px] font-semibold text-slate-500">
                      Default NotoLoop Store Gradient Active
                    </span>
                  )}
                </div>

                {bannerUploadError && (
                  <p className="text-xs font-semibold text-red-600">
                    {bannerUploadError}
                  </p>
                )}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Academic Details</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentStep(5)}
                className="px-6 py-2.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold inline-flex items-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Save &amp; Continue to Payment Account</span>
                <ArrowRight className="w-4 h-4 text-[#84CC16]" />
              </button>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* STEP 5: Receiving Payment Account (Upwork-Style Method)  */}
        {/* ======================================================== */}
        {currentStep === 5 && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0B1B3D]">
                  5. Receiving Payment Account
                </h2>
                <p className="text-xs text-slate-500">
                  Please select a Receiving payment account. You can select and setup one method.
                </p>
              </div>
            </div>

            {/* 3 Selectable Payment Method Cards */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700">
                Select Receiving Method (Only 1 active method supported) *
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {/* 1. bKash Card */}
                <button
                  type="button"
                  onClick={() => setPayoutMethod('bKash')}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative flex flex-col justify-between ${payoutMethod === 'bKash'
                    ? 'border-[#E2136E] bg-pink-50/50 shadow-md ring-2 ring-[#E2136E]/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                    }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded-xl bg-[#E2136E]/10 flex items-center justify-center text-[#E2136E] font-black text-sm">
                      ৳
                    </div>
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${payoutMethod === 'bKash'
                        ? 'border-[#E2136E] bg-[#E2136E] text-white'
                        : 'border-slate-300'
                        }`}
                    >
                      {payoutMethod === 'bKash' && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-black text-slate-900">bKash</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Instant mobile wallet payout within minutes
                    </p>
                  </div>
                </button>

                {/* 2. Nagad Card */}
                <button
                  type="button"
                  onClick={() => setPayoutMethod('Nagad')}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative flex flex-col justify-between ${payoutMethod === 'Nagad'
                    ? 'border-[#F7941D] bg-orange-50/50 shadow-md ring-2 ring-[#F7941D]/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                    }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded-xl bg-[#F7941D]/10 flex items-center justify-center text-[#F7941D] font-black text-sm">
                      ৳
                    </div>
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${payoutMethod === 'Nagad'
                        ? 'border-[#F7941D] bg-[#F7941D] text-white'
                        : 'border-slate-300'
                        }`}
                    >
                      {payoutMethod === 'Nagad' && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-black text-slate-900">Nagad</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Postal digital wallet payout
                    </p>
                  </div>
                </button>

                {/* 3. Bank Account Card */}
                <button
                  type="button"
                  onClick={() => setPayoutMethod('Bank Account')}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative flex flex-col justify-between ${payoutMethod === 'Bank Account'
                    ? 'border-[#003366] bg-blue-50/60 shadow-md ring-2 ring-[#003366]/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                    }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded-xl bg-[#003366]/10 flex items-center justify-center text-[#003366]">
                      <Landmark className="w-4 h-4" />
                    </div>
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${payoutMethod === 'Bank Account'
                        ? 'border-[#003366] bg-[#003366] text-white'
                        : 'border-slate-300'
                        }`}
                    >
                      {payoutMethod === 'Bank Account' && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-black text-slate-900">Bank Account</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Direct electronic transfer (BEFTN / NPSB)
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Conditional Form: bKash */}
            {payoutMethod === 'bKash' && (
              <div className="p-5 rounded-2xl bg-pink-50/40 border border-pink-200/80 space-y-3 animate-in fade-in duration-200">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#E2136E]" />
                  <h4 className="text-xs font-bold text-slate-900">
                    bKash Wallet Number
                  </h4>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    bKash Mobile Number (11 Digits) *
                  </label>
                  <input
                    type="text"
                    required
                    value={bKashNumber}
                    onChange={(e) => setBKashNumber(e.target.value)}
                    placeholder="01757436740"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-pink-200 bg-white text-xs sm:text-sm font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#E2136E]"
                  />
                  <p className="text-[11px] text-slate-500">
                    Funds earned from note sales will be sent to this bKash number within 24 hours.
                  </p>
                </div>
              </div>
            )}

            {/* Conditional Form: Nagad */}
            {payoutMethod === 'Nagad' && (
              <div className="p-5 rounded-2xl bg-orange-50/40 border border-orange-200/80 space-y-3 animate-in fade-in duration-200">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#F7941D]" />
                  <h4 className="text-xs font-bold text-slate-900">
                    Nagad Wallet Number
                  </h4>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Nagad Mobile Number (11 Digits) *
                  </label>
                  <input
                    type="text"
                    required
                    value={nagadNumber}
                    onChange={(e) => setNagadNumber(e.target.value)}
                    placeholder="01757436740"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-orange-200 bg-white text-xs sm:text-sm font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#F7941D]"
                  />
                  <p className="text-[11px] text-slate-500">
                    Automated disbursements will be credited to this Nagad account.
                  </p>
                </div>
              </div>
            )}

            {/* Conditional Form: Bank Account (Exact Requested Fields) */}
            {payoutMethod === 'Bank Account' && (
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 animate-in fade-in duration-200">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                  <Building2 className="w-4 h-4 text-[#003366]" />
                  <h4 className="text-xs font-bold text-slate-900">
                    Commercial Bank Account Details (Bangladesh)
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Account Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Account Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={bankAccountName}
                      onChange={(e) => setBankAccountName(e.target.value)}
                      placeholder="e.g. GAZI MD. ABU JAYED"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#003366]"
                    />
                  </div>

                  {/* Account Number */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Account Number *
                    </label>
                    <input
                      type="text"
                      required
                      value={bankAccountNumber}
                      onChange={(e) => setBankAccountNumber(e.target.value)}
                      placeholder="e.g. 1060458080001"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#003366]"
                    />
                  </div>

                  {/* Bank Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Bank Name *
                    </label>
                    <select
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#003366] cursor-pointer"
                    >
                      <option value="">Select Bank...</option>
                      {BANGLADESH_BANKS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* District Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      District Name *
                    </label>
                    <select
                      value={districtName}
                      onChange={(e) => setDistrictName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#003366] cursor-pointer"
                    >
                      <option value="">Select District...</option>
                      {BANGLADESH_DISTRICTS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Branch Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Branch Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={branchName}
                      onChange={(e) => setBranchName(e.target.value)}
                      placeholder="e.g. Mirzapur"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#003366]"
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Phone Number *
                    </label>
                    <div className="relative flex items-center">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5" />
                      <input
                        type="text"
                        required
                        value={bankPhoneNumber}
                        onChange={(e) => setBankPhoneNumber(e.target.value)}
                        placeholder="01757436740"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#003366]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCurrentStep(4)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Store Info</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentStep(6)}
                className="px-6 py-2.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold inline-flex items-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Save &amp; Continue to Review</span>
                <ArrowRight className="w-4 h-4 text-[#84CC16]" />
              </button>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* STEP 6: Review & Activate (Upwork Final Step)            */}
        {/* ======================================================== */}
        {currentStep === 6 && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-2xl bg-lime-100 text-[#003366] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#84CC16]" />
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0B1B3D]">
                  6. Review &amp; Activate Account
                </h2>
                <p className="text-xs text-slate-500">
                  Confirm all sections to achieve 100% profile completion and activate your verified store.
                </p>
              </div>
            </div>

            {/* Upwork-style Summary Review Cards */}
            <div className="space-y-3">
              {/* Step 1 Review */}
              <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">1. Registration Complete</h4>
                    <p className="text-[11px] text-slate-600">
                      Email: <span className="font-mono">{email}</span> • Security PIN Active
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-md border border-emerald-200">
                  Completed ✓
                </span>
              </div>

              {/* Step 2 Review: Profile Information */}
              <div
                className={`p-4 rounded-2xl border flex items-center justify-between ${
                  isStep2Done
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : 'bg-rose-50/70 border-rose-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                      isStep2Done
                        ? 'bg-emerald-600 text-white'
                        : 'bg-rose-600 text-white'
                    }`}
                  >
                    {isStep2Done ? '✓' : '!'}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">2. Profile Information</h4>
                    <p className="text-[11px] text-slate-600">
                      {isStep2Done
                        ? `${name} • ${email} • ${phone}`
                        : 'Missing required profile details (photo, full name, or phone)'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="text-xs font-bold text-[#003366] hover:text-[#84CC16] flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{isStep2Done ? 'Edit' : 'Complete'}</span>
                </button>
              </div>

              {/* Step 3 Review: Student Academic Details */}
              <div
                className={`p-4 rounded-2xl border flex items-center justify-between ${
                  isStep3Done
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : 'bg-rose-50/70 border-rose-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                      isStep3Done
                        ? 'bg-emerald-600 text-white'
                        : 'bg-rose-600 text-white'
                    }`}
                  >
                    {isStep3Done ? '✓' : '!'}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">3. Student Academic Details</h4>
                    <p className="text-[11px] text-slate-600">
                      {isStep3Done
                        ? `${university} • ${department} (${year})`
                        : 'Missing institution, department, or year level'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="text-xs font-bold text-[#003366] hover:text-[#84CC16] flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{isStep3Done ? 'Edit' : 'Complete'}</span>
                </button>
              </div>

              {/* Step 4 Review: Store Information */}
              <div
                className={`p-4 rounded-2xl border flex items-center justify-between ${
                  isStep4Done
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : 'bg-rose-50/70 border-rose-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                      isStep4Done
                        ? 'bg-emerald-600 text-white'
                        : 'bg-rose-600 text-white'
                    }`}
                  >
                    {isStep4Done ? '✓' : '!'}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">4. Store Information</h4>
                    <p className="text-[11px] text-slate-600 truncate max-w-md">
                      {isStep4Done
                        ? `${storeName} (@${storeUsername}) • notoloop.com/stores/${storeUsername}`
                        : 'Incomplete — complete Store Information to upload, buy, and sell notes'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCurrentStep(4)}
                  className="text-xs font-bold text-[#003366] hover:text-[#84CC16] flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{isStep4Done ? 'Edit' : 'Complete'}</span>
                </button>
              </div>

              {/* Step 5 Review: Receiving Payment Account */}
              <div
                className={`p-4 rounded-2xl border flex items-center justify-between ${
                  isStep5Done
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : 'bg-rose-50/70 border-rose-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                      isStep5Done
                        ? 'bg-emerald-600 text-white'
                        : 'bg-rose-600 text-white'
                    }`}
                  >
                    {isStep5Done ? '✓' : '!'}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">5. Receiving Payment Account</h4>
                    <p className="text-[11px] text-slate-600">
                      {!isStep5Done ? (
                        'Incomplete — add your bKash, Nagad, or Bank Account details'
                      ) : payoutMethod === 'bKash' ? (
                        <span>bKash Wallet: <strong className="font-mono">{bKashNumber}</strong></span>
                      ) : payoutMethod === 'Nagad' ? (
                        <span>Nagad Wallet: <strong className="font-mono">{nagadNumber}</strong></span>
                      ) : (
                        <span>
                          {bankName} • A/C: <strong className="font-mono">{bankAccountNumber}</strong> • Name: {bankAccountName} • Branch: {branchName}, {districtName}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCurrentStep(5)}
                  className="text-xs font-bold text-[#003366] hover:text-[#84CC16] flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{isStep5Done ? 'Edit' : 'Complete'}</span>
                </button>
              </div>
            </div>

            {/* Celebration or Action-Required Banner */}
            {progressPoints === 100 ? (
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-50 via-lime-50 to-emerald-50 border-2 border-[#84CC16]/60 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#84CC16] text-[#003366] flex items-center justify-center font-black text-2xl shrink-0 shadow-md">
                  ★
                </div>
                <div>
                  <h3 className="text-sm font-black text-emerald-950">
                    Ready for 100% Store Approval &amp; Selling
                  </h3>
                  <p className="text-xs text-emerald-900/80 mt-0.5">
                    Click below to activate your account. You will immediately be granted full selling permissions to publish notes and receive automated payouts.
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs sm:text-sm font-black text-rose-950">
                    Complete All Red Steps to Activate ({progressPoints}% Done)
                  </h3>
                  <p className="text-xs text-rose-800 mt-0.5">
                    Please complete all remaining red sections (including Store Information and Receiving Payment Account) before submitting for approval.
                  </p>
                </div>
              </div>
            )}

            {/* Final Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCurrentStep(5)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Payment Setup</span>
              </button>

              <button
                type="button"
                onClick={() => handleFinalSubmit()}
                disabled={isSaving || progressPoints < 100}
                className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#003366]/20 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Save className="w-4 h-4 text-[#84CC16]" />
                    <span>Submit Profile &amp; Activate 100% Store</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
