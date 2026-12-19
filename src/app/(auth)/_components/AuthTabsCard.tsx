'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  Eye,
  EyeOff,
  CheckCircle2,
  ArrowRight,
  Banknote,
  TrendingUp,
  Users,
  Compass,
  Mail,
  Lock,
  User,
  GraduationCap,
  Sparkles,
  AlertCircle,
  KeyRound,
  RefreshCw,
  Tag,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Logo } from '@/components/shared/Logo';
import {
  useResendOtpMutation,
  useSignupMutation,
  useVerifyOtpMutation,
} from '@/store/api/endpoints';
import {
  StudyLevel,
  STUDY_LEVEL_OPTIONS,
  getInstitutionsByLevel,
} from '@/constants/institutions';
import { SearchableInstitutionSelect } from '@/components/ui/SearchableInstitutionSelect';
import { Modal } from '@/components/ui/Modal';

interface AuthTabsCardProps {
  initialTab?: 'signin' | 'signup';
}

export const AuthTabsCard: React.FC<AuthTabsCardProps> = ({
  initialTab = 'signin',
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const { login } = useAuth();
  const [signupMutation] = useSignupMutation();
  const [verifyOtpMutation] = useVerifyOtpMutation();
  const [resendOtpMutation] = useResendOtpMutation();

  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>(
    initialTab || (pathname === '/signup' ? 'signup' : 'signin')
  );

  // Sync tab if URL changes
  useEffect(() => {
    if (pathname === '/signup') {
      setActiveTab('signup');
    } else if (pathname === '/login') {
      setActiveTab('signin');
    }
  }, [pathname]);

  const handleTabChange = (tab: 'signin' | 'signup') => {
    setActiveTab(tab);
    setSignUpStep('details');
    setError('');
    if (typeof window !== 'undefined') {
      const targetUrl = tab === 'signin' ? '/login' : '/signup';
      window.history.replaceState(null, '', targetUrl);
    }
  };

  // Sign In States
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [showSignInPassword, setShowSignInPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Sign Up States
  const [signUpStep, setSignUpStep] = useState<'details' | 'otp'>('details');
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [studyLevel, setStudyLevel] = useState<StudyLevel>('university');
  const [signUpUniversity, setSignUpUniversity] = useState('North South University - NSU');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState('');
  const [showSignUpConfirmPassword, setShowSignUpConfirmPassword] = useState(false);
  const [agreedToLegal, setAgreedToLegal] = useState(false);

  const handleStudyLevelChange = (newLevel: StudyLevel) => {
    setStudyLevel(newLevel);
    const topInst = getInstitutionsByLevel(newLevel)[0];
    if (topInst) {
      setSignUpUniversity(`${topInst.name} - ${topInst.shortName}`);
    } else {
      setSignUpUniversity('');
    }
  };

  // Referral / Coupon States
  const [referralCode, setReferralCode] = useState('');
  const [referralApplied, setReferralApplied] = useState(false);
  const [referralError, setReferralError] = useState('');

  const handleApplyReferral = () => {
    const code = referralCode.trim().toUpperCase();
    if (!code) {
      setReferralError('Please enter a referral or coupon code.');
      return;
    }
    setReferralError('');
    setReferralApplied(true);
  };

  const handleRemoveReferral = () => {
    setReferralCode('');
    setReferralApplied(false);
    setReferralError('');
  };

  // OTP Verification States
  const [otpValues, setOtpValues] = useState<string[]>(['', '', '', '', '', '']);
  const [otpResendSeconds, setOtpResendSeconds] = useState(45);
  const [otpSuccessModalOpen, setOtpSuccessModalOpen] = useState(false);
  const otpInputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // UX Feedback States
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null);

  // Check for redirect query param
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const red = params.get('redirect');
      if (red) {
        setRedirectUrl(red);
      }
    }
  }, []);

  // OTP Resend Countdown Timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (signUpStep === 'otp' && otpResendSeconds > 0) {
      timer = setTimeout(() => {
        setOtpResendSeconds((prev) => prev - 1);
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [signUpStep, otpResendSeconds]);

  // Password Strength Calculation (0 to 4)
  const calculatePasswordStrength = (pass: string) => {
    if (!pass) return 0;
    let score = 0;
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;
    return score;
  };

  const passwordStrength = calculatePasswordStrength(signUpPassword);

  const getStrengthLabel = (score: number) => {
    switch (score) {
      case 0:
      case 1:
        return { text: 'Weak', color: 'bg-rose-500', textColor: 'text-rose-600' };
      case 2:
        return { text: 'Fair', color: 'bg-amber-500', textColor: 'text-amber-600' };
      case 3:
        return { text: 'Good', color: 'bg-sky-500', textColor: 'text-sky-600' };
      case 4:
        return { text: 'Strong', color: 'bg-[#10B981]', textColor: 'text-[#10B981]' };
      default:
        return { text: 'Weak', color: 'bg-slate-200', textColor: 'text-slate-400' };
    }
  };

  // Sign In Submission
  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!signInEmail || !signInPassword) {
      setError('Please provide both email and password.');
      return;
    }

    setIsLoading(true);
    const res = await login(signInEmail, signInPassword);
    setIsLoading(false);

    if (res.success) {
      setToastMessage('Signed in successfully! Redirecting...');
      setTimeout(() => {
        router.push(redirectUrl || '/dashboard');
      }, 600);
    } else {
      setError(
        res.error || 'Invalid email or password. Please check your credentials and try again.'
      );
    }
  };

  // Sign Up Step 1 (Details) Submission -> Call /auth/signup & Advance to OTP
  const handleSignUpDetailsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!signUpName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!signUpEmail.includes('@')) {
      setError('Please enter a valid student or university email.');
      return;
    }
    if (signUpPassword.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (signUpPassword !== signUpConfirmPassword) {
      setError('Password and Confirm Password do not match.');
      return;
    }
    if (!agreedToLegal) {
      setError('Please agree to the Terms of Service and Privacy Policy to continue.');
      return;
    }

    const matchedInst = getInstitutionsByLevel(studyLevel).find(
      (inst) => `${inst.name} - ${inst.shortName}` === signUpUniversity || inst.name === signUpUniversity
    );

    setIsLoading(true);
    try {
      const res = await signupMutation({
        full_name: signUpName.trim(),
        email: signUpEmail.trim().toLowerCase(),
        password: signUpPassword,
        confirm_password: signUpConfirmPassword,
        referral_code: referralCode.trim() ? referralCode.trim().toUpperCase() : undefined,
        study_level: studyLevel,
        institution_slug: matchedInst?.shortName?.toLowerCase(),
      }).unwrap();

      setSignUpStep('otp');
      setOtpValues(['', '', '', '', '', '']);
      setOtpResendSeconds(res.data.resend_cooldown_seconds || 45);
      setToastMessage('Verification code sent to your email!');
      setTimeout(() => setToastMessage(null), 3500);
    } catch (err) {
      const apiErr = err as { data?: { message?: string; detail?: string } };
      setError(
        apiErr?.data?.message ||
        apiErr?.data?.detail ||
        'Unable to create account. Please check your details.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  // OTP Input Handler (supports single digit, autofill, and Ctrl+V paste)
  const applyOtpDigits = (startIndex: number, rawDigits: string) => {
    const digits = rawDigits.replace(/\D/g, '');
    if (!digits) return;
    const newOtp = [...otpValues];
    const baseIndex = digits.length >= 6 ? 0 : startIndex;
    for (let i = 0; i < digits.length && baseIndex + i < 6; i += 1) {
      newOtp[baseIndex + i] = digits[i];
    }
    setOtpValues(newOtp);
    const focusIndex = Math.min(baseIndex + digits.length, 5);
    otpInputsRef.current[focusIndex]?.focus();
  };

  const handleOtpChange = (index: number, value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (!cleaned) {
      const newOtp = [...otpValues];
      newOtp[index] = '';
      setOtpValues(newOtp);
      return;
    }
    if (cleaned.length > 1) {
      applyOtpDigits(index, cleaned);
      return;
    }
    const newOtp = [...otpValues];
    newOtp[index] = cleaned;
    setOtpValues(newOtp);

    // Auto-focus next box
    if (index < 5) {
      otpInputsRef.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (index: number, e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text');
    const digits = pasted.replace(/\D/g, '');
    if (!digits) return;
    e.preventDefault();
    applyOtpDigits(index, digits);
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      otpInputsRef.current[index - 1]?.focus();
    }
  };

  // OTP Verification Submission
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const fullCode = otpValues.join('');
    if (fullCode.length < 6) {
      setError('Please enter the complete 6-digit code.');
      return;
    }

    setIsLoading(true);
    try {
      await verifyOtpMutation({
        email: signUpEmail.trim().toLowerCase(),
        otp: fullCode,
      }).unwrap();

      setOtpSuccessModalOpen(true);
    } catch (err) {
      const apiErr = err as { data?: { message?: string; detail?: string } };
      setError(apiErr?.data?.message || apiErr?.data?.detail || 'Invalid or expired OTP code.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (otpResendSeconds > 0) return;
    setError('');
    try {
      await resendOtpMutation({
        email: signUpEmail.trim().toLowerCase(),
        purpose: 'signup',
      }).unwrap();
      setOtpResendSeconds(45);
      setToastMessage('A new 6-digit code has been sent to your email.');
      setTimeout(() => setToastMessage(null), 3500);
    } catch (err) {
      const apiErr = err as { data?: { message?: string; detail?: string } };
      setError(apiErr?.data?.message || apiErr?.data?.detail || 'Please wait before requesting another code.');
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-2xl">
      {/* Toast Floating Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-[#0A2540] text-white px-5 py-3 rounded-2xl shadow-2xl border border-[#A3E635]/40 flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="w-6 h-6 rounded-full bg-[#10B981] flex items-center justify-center text-white">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* LEFT COLUMN: Deep Navy Brand Identity Pane (Desktop 5-cols) */}
      <div className="hidden lg:flex lg:col-span-5 bg-[#0A2540] p-8 lg:p-10 flex-col justify-between text-white relative overflow-hidden">
        {/* Ambient Lemon & Cyan Glow Blobs */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#10B981]/15 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute bottom-10 left-0 w-80 h-80 bg-[#0284C7]/20 rounded-full blur-[100px] pointer-events-none" />

        {/* Top: Logo */}
        <div className="relative z-10">
          <Logo variant="dark" size="md" showTagline={true} />
        </div>

        {/* Middle: Brand Pitch & How It Works */}
        <div className="relative z-10 space-y-6 my-auto py-6">
          <div className="space-y-3">
            <h2 className="text-2xl lg:text-[26px] font-black tracking-tight text-white leading-[1.2]">
              Learn together. Share knowledge.{' '}
              <span className="text-[#A3E635]">Earn from what you know.</span>
            </h2>

            <div className="flex items-center gap-2.5 pt-1">
              <span className="text-[11px] font-black uppercase tracking-[0.14em] text-[#38BDF8]">
                How It Works
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-[#38BDF8]/40 to-transparent" />
            </div>
          </div>

          {/* 4 Empowering Pillars */}
          <div className="space-y-2.5">
            {[
              {
                num: '01',
                title: 'Empowering through Monetization',
                desc: 'Turn verified lecture notes and guides into steady student income.',
                icon: Banknote,
                iconClass: 'bg-emerald-500/15 text-[#34D399] border-emerald-400/30',
              },
              {
                num: '02',
                title: 'Empowering through Upskilling',
                desc: 'Sharpen core subjects and build exam-ready mastery.',
                icon: TrendingUp,
                iconClass: 'bg-sky-500/15 text-[#38BDF8] border-sky-400/30',
              },
              {
                num: '03',
                title: 'Empowering through Collaborations',
                desc: 'Share resources and solve tough topics with campus peers.',
                icon: Users,
                iconClass: 'bg-lime-500/15 text-[#A3E635] border-lime-400/30',
              },
              {
                num: '04',
                title: 'Empowering through Mentoring',
                desc: 'Learn from top seniors and guide fellow students to succeed.',
                icon: Compass,
                iconClass: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.08] transition-colors flex items-start gap-3"
                >
                  <div
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${item.iconClass}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-black text-slate-400">
                        {item.num}
                      </span>
                      <h3 className="text-xs sm:text-[13px] font-extrabold text-white leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[11px] text-slate-300/90 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Accent Bar */}
        <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-300">
          <span className="font-semibold">Built for Students across Bangladesh</span>
          <span className="font-mono text-[#A3E635] font-bold">NotoLoop</span>
        </div>
      </div>

      {/* RIGHT COLUMN: Clean White Auth Interaction Card (Desktop 7-cols) */}
      <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center bg-white">
        {/* Mobile Header Logo */}
        <div className="lg:hidden flex justify-center mb-6">
          <Logo variant="light" size="md" showTagline={true} />
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2 animate-in fade-in">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
            <span>{error}</span>
          </div>
        )}

        {/* Segmented Button Switcher: Sign In / Sign Up */}
        <div className="w-full bg-[#F1F5F9] p-1 rounded-2xl flex items-center mb-6">
          <button
            type="button"
            onClick={() => handleTabChange('signin')}
            className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer text-center ${activeTab === 'signin'
              ? 'bg-white text-[#0A2540] shadow-sm'
              : 'text-slate-500 hover:text-slate-800'
              }`}
          >
            Sign In
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('signup')}
            className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer text-center ${activeTab === 'signup'
              ? 'bg-white text-[#0A2540] shadow-sm'
              : 'text-slate-500 hover:text-slate-800'
              }`}
          >
            Sign Up
          </button>
        </div>

        {/* TAB 1: SIGN IN FORM */}
        {activeTab === 'signin' && (
          <form onSubmit={handleSignInSubmit} className="space-y-4 animate-in fade-in duration-200">
            {/* High-Visibility Red Error Message */}
            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 text-xs font-bold flex items-start gap-2.5 animate-in fade-in">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{error}</span>
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-800">
                University Email or Username
              </label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  required
                  value={signInEmail}
                  onChange={(e) => setSignInEmail(e.target.value)}
                  placeholder="name@university.edu or your email"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16] focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-800">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  type={showSignInPassword ? 'text' : 'password'}
                  required
                  value={signInPassword}
                  onChange={(e) => setSignInPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16] focus:border-transparent transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowSignInPassword(!showSignInPassword)}
                  className="absolute right-3 text-slate-400 hover:text-slate-700 cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showSignInPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between pt-0.5">
              <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-[#003366] focus:ring-[#84CC16]"
                />
                <span>Keep me signed in</span>
              </label>
            </div>

            {/* Sign In CTA Button (Navy Blue with Lemon Green accent) */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-[#003366] hover:bg-[#002244] text-white font-bold text-sm border border-[#84CC16]/60 shadow-md hover:shadow-emerald-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Sign In to Notoloop</span>
                    <ArrowRight className="w-4 h-4 text-[#84CC16]" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: SIGN UP FORM */}
        {activeTab === 'signup' && (
          <>
            {/* Step 1: Details */}
            {signUpStep === 'details' && (
              <form onSubmit={handleSignUpDetailsSubmit} className="space-y-3.5 animate-in fade-in duration-200">
                {/* Full Name */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-800">
                    Full Name
                  </label>
                  <div className="relative flex items-center">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={signUpName}
                      onChange={(e) => setSignUpName(e.target.value)}
                      placeholder="e.g. Sarah Tasnim"
                      className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981] transition-all"
                    />
                  </div>
                </div>

                {/* Study Level & University / Institution Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* 1. Study Level Dropdown (First) */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-800">
                      Study Level
                    </label>
                    <div className="relative flex items-center">
                      <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                      <select
                        value={studyLevel}
                        onChange={(e) => handleStudyLevelChange(e.target.value as StudyLevel)}
                        className="w-full pl-10 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#10B981] cursor-pointer"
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
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold text-slate-800">
                        {studyLevel === 'university'
                          ? 'University / Campus'
                          : studyLevel === 'college'
                            ? 'College (HSC)'
                            : studyLevel === 'school'
                              ? 'School (Secondary)'
                              : 'Institution (English Medium)'}
                      </label>
                      <span className="text-[10px] text-slate-400 font-medium">
                        Searchable
                      </span>
                    </div>
                    <SearchableInstitutionSelect
                      studyLevel={studyLevel}
                      value={signUpUniversity}
                      onChange={(val) => setSignUpUniversity(val)}
                    />
                  </div>
                </div>

                {/* Email Field */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-800">
                    Student Email Address
                  </label>
                  <div className="relative flex items-center">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={signUpEmail}
                      onChange={(e) => setSignUpEmail(e.target.value)}
                      placeholder="e.g. sarah.tasnim@northsouth.edu"
                      className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981] transition-all"
                    />
                  </div>
                </div>

                {/* Password Field + Live Strength Meter */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-800">
                    Password
                  </label>
                  <div className="relative flex items-center">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                    <input
                      type={showSignUpPassword ? 'text' : 'password'}
                      required
                      value={signUpPassword}
                      onChange={(e) => setSignUpPassword(e.target.value)}
                      placeholder="Create a strong password"
                      className="w-full pl-10 pr-10 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignUpPassword(!showSignUpPassword)}
                      className="absolute right-3 text-slate-400 hover:text-slate-700 cursor-pointer"
                      aria-label="Toggle password visibility"
                    >
                      {showSignUpPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Password Strength Indicator */}
                  {signUpPassword && (
                    <div className="pt-1.5 space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-500">Password strength:</span>
                        <span className={`font-bold ${getStrengthLabel(passwordStrength).textColor}`}>
                          {getStrengthLabel(passwordStrength).text}
                        </span>
                      </div>
                      <div className="grid grid-cols-4 gap-1.5 h-1.5 w-full">
                        {[1, 2, 3, 4].map((step) => (
                          <div
                            key={step}
                            className={`h-full rounded-full transition-all duration-300 ${passwordStrength >= step
                              ? getStrengthLabel(passwordStrength).color
                              : 'bg-slate-200'
                              }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Password Field */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-800">
                    Confirm Password
                  </label>
                  <div className="relative flex items-center">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                    <input
                      type={showSignUpConfirmPassword ? 'text' : 'password'}
                      required
                      value={signUpConfirmPassword}
                      onChange={(e) => setSignUpConfirmPassword(e.target.value)}
                      placeholder="Re-enter your password"
                      className="w-full pl-10 pr-10 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignUpConfirmPassword(!showSignUpConfirmPassword)}
                      className="absolute right-3 text-slate-400 hover:text-slate-700 cursor-pointer"
                      aria-label="Toggle confirm password visibility"
                    >
                      {showSignUpConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {signUpConfirmPassword && (
                    <p
                      className={`text-[11px] font-semibold ${signUpPassword === signUpConfirmPassword
                        ? 'text-emerald-600'
                        : 'text-rose-500'
                        }`}
                    >
                      {signUpPassword === signUpConfirmPassword
                        ? 'Passwords match'
                        : 'Passwords do not match'}
                    </p>
                  )}
                </div>

                {/* Referral Code Field */}
                <div className="space-y-1.5 pt-0.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-slate-800">
                      Referral Code
                    </label>

                  </div>

                  <div className="relative flex items-center">
                    <Tag className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                    <input
                      type="text"
                      value={referralCode}
                      onChange={(e) => {
                        setReferralCode(e.target.value.toUpperCase());
                        if (referralApplied) setReferralApplied(false);
                        if (referralError) setReferralError('');
                      }}
                      placeholder="e.g. NOTOFREE"
                      className={`w-full pl-10 pr-20 py-2 rounded-xl border bg-white text-xs sm:text-sm font-mono uppercase tracking-wider placeholder:normal-case placeholder:font-sans placeholder:tracking-normal placeholder:text-slate-400 focus:outline-none transition-all ${referralApplied
                        ? 'border-emerald-500 text-emerald-800 bg-emerald-50/20 ring-2 ring-emerald-500/20'
                        : 'border-slate-200 text-slate-900 focus:ring-2 focus:ring-[#10B981]'
                        }`}
                    />

                    {/* Apply Button / Applied State Badge */}
                    <div className="absolute right-1.5 flex items-center">
                      {referralApplied ? (
                        <div className="flex items-center gap-1 bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-lg text-[11px] font-extrabold shadow-2xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Applied</span>
                          <button
                            type="button"
                            onClick={handleRemoveReferral}
                            className="ml-1 text-emerald-600 hover:text-rose-600 cursor-pointer font-bold"
                            title="Remove code"
                          >
                            ×
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={handleApplyReferral}
                          disabled={!referralCode.trim()}
                          className="px-3 py-1 rounded-lg bg-[#0A2540] hover:bg-[#0B1B3D] disabled:opacity-40 text-white font-bold text-xs transition-all cursor-pointer disabled:cursor-not-allowed shadow-2xs active:scale-95"
                        >
                          Apply
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Feedback Message */}
                  {referralApplied && (
                    <p className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1 animate-in fade-in duration-150">
                      <Sparkles className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span>Referral code applied!</span>
                    </p>
                  )}

                  {referralError && (
                    <p className="text-[11px] font-semibold text-rose-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 text-rose-500 shrink-0" />
                      <span>{referralError}</span>
                    </p>
                  )}
                </div>

                {/* Terms of Service & Privacy Policy Agreement */}
                <div className="pt-1 flex items-start gap-2.5">
                  <input
                    id="signup-legal-agree"
                    type="checkbox"
                    checked={agreedToLegal}
                    onChange={(e) => {
                      setAgreedToLegal(e.target.checked);
                      if (e.target.checked && error) setError('');
                    }}
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#0A2540] focus:ring-[#84CC16] cursor-pointer shrink-0"
                  />
                  <div className="text-xs text-slate-600 leading-relaxed select-none">
                    <label htmlFor="signup-legal-agree" className="cursor-pointer">
                      I agree with the{' '}
                    </label>
                    <Link
                      href="/terms-of-service"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#003366] hover:text-[#009CD4] underline underline-offset-2"
                    >
                      Terms of Service
                    </Link>
                    <label htmlFor="signup-legal-agree" className="cursor-pointer">
                      {' '}
                      and{' '}
                    </label>
                    <Link
                      href="/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#003366] hover:text-[#009CD4] underline underline-offset-2"
                    >
                      Privacy Policy
                    </Link>
                    <span>.</span>
                  </div>
                </div>

                {/* Sign Up CTA Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isLoading || !agreedToLegal}
                    className="w-full py-3 rounded-xl bg-[#0A2540] hover:bg-[#0B1B3D] text-white font-bold text-sm border-2 border-[#A3E635] shadow-md hover:shadow-emerald-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Continue to OTP Verification</span>
                        <ArrowRight className="w-4 h-4 text-[#A3E635]" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            <Modal
              isOpen={otpSuccessModalOpen}
              onClose={() => {
                setOtpSuccessModalOpen(false);
                setSignUpStep('details');
                setActiveTab('signin');
                router.push('/login');
              }}
              title="OTP Verification Successful"
              description="Your account verification is complete."
              maxWidth="sm"
            >
              <div className="text-center space-y-4 py-2">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-base font-black text-[#003366]">
                    Email Verified Successfully!
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Your NotoLoop account has been verified. Please sign in with your email and password to continue.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOtpSuccessModalOpen(false);
                    setSignUpStep('details');
                    setActiveTab('signin');
                    router.push('/login');
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#003366] hover:bg-[#0B1B3D] text-white font-bold text-sm border-2 border-[#84CC16] shadow-sm transition-all cursor-pointer"
                >
                  OK
                </button>
              </div>
            </Modal>

            {/* Step 2: OTP Verification Step */}
            {signUpStep === 'otp' && (
              <form onSubmit={handleVerifyOtp} className="space-y-4 animate-in fade-in duration-200">
                <div className="text-center space-y-1 pb-2">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#10B981] border border-emerald-200 flex items-center justify-center mx-auto mb-2">
                    <KeyRound className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Verify Your Student Email
                  </h3>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto">
                    We sent a 6-digit confirmation code to{' '}
                    <span className="font-semibold text-slate-800">{signUpEmail || 'your email'}</span>.
                  </p>
                </div>

                {/* 6 OTP Input Boxes */}
                <div className="flex justify-center items-center gap-2 sm:gap-2.5 py-2">
                  {otpValues.map((val, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpInputsRef.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                      maxLength={6}
                      value={val}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onPaste={(e) => handleOtpPaste(idx, e)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      className="w-10 sm:w-12 h-12 text-center text-lg font-black rounded-xl border border-slate-300 focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 bg-slate-50 text-slate-900 outline-none transition-all"
                    />
                  ))}
                </div>

                {/* Submit Verification Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 rounded-xl bg-[#0A2540] hover:bg-[#0B1B3D] text-white font-bold text-sm border-2 border-[#A3E635] shadow-md hover:shadow-emerald-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {isLoading ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Verify &amp; Launch Notoloop</span>
                        <CheckCircle2 className="w-4 h-4 text-[#A3E635]" />
                      </>
                    )}
                  </button>
                </div>

                {/* Resend and Edit Email links */}
                <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setSignUpStep('details')}
                    className="text-slate-500 hover:text-[#0A2540] font-medium cursor-pointer"
                  >
                    ← Edit details
                  </button>

                  <button
                    type="button"
                    disabled={otpResendSeconds > 0}
                    onClick={handleResendOtp}
                    className={`flex items-center gap-1 font-semibold cursor-pointer ${otpResendSeconds > 0
                      ? 'text-slate-400 cursor-not-allowed'
                      : 'text-[#10B981] hover:underline'
                      }`}
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>
                      {otpResendSeconds > 0
                        ? `Resend in ${otpResendSeconds}s`
                        : 'Resend code'}
                    </span>
                  </button>
                </div>
              </form>
            )}

            <Modal
              isOpen={otpSuccessModalOpen}
              onClose={() => {
                setOtpSuccessModalOpen(false);
                setSignUpStep('details');
                setActiveTab('signin');
                router.push('/login');
              }}
              title="OTP Verification Successful"
              description="Your account verification is complete."
              maxWidth="sm"
            >
              <div className="text-center space-y-4 py-2">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-base font-black text-[#003366]">
                    Email Verified Successfully!
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Your NotoLoop account has been verified. Please sign in with your email and password to continue.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOtpSuccessModalOpen(false);
                    setSignUpStep('details');
                    setActiveTab('signin');
                    router.push('/login');
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#003366] hover:bg-[#0B1B3D] text-white font-bold text-sm border-2 border-[#84CC16] shadow-sm transition-all cursor-pointer"
                >
                  OK
                </button>
              </div>
            </Modal>
          </>
        )}
      </div>
    </div>
  );
};
