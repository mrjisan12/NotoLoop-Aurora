'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Mail,
  CheckCircle2,
  ArrowLeft,
  Send,
  KeyRound,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { Logo } from '@/components/shared/Logo';
import {
  useForgotPasswordMutation,
  useResetPasswordMutation,
} from '@/store/api/endpoints';

function extractErrorMessage(err: unknown, fallback: string): string {
  const apiErr = err as { data?: { message?: string; detail?: string } };
  return apiErr?.data?.message || apiErr?.data?.detail || fallback;
}

type ResetStep = 'request' | 'reset' | 'success';

export const ForgotPasswordForm: React.FC = () => {
  const [step, setStep] = useState<ResetStep>('request');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [resendCooldown, setResendCooldown] = useState(0);

  const [forgotPassword, { isLoading: isSendingCode }] = useForgotPasswordMutation();
  const [resetPassword, { isLoading: isResetting }] = useResetPasswordMutation();

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setTimeout(() => setResendCooldown((prev) => prev - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [resendCooldown]);

  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail) {
      setErrorMsg('Please enter your registered email address.');
      return;
    }

    try {
      const res = await forgotPassword({ email: trimmedEmail }).unwrap();
      setEmail(trimmedEmail);
      setStep('reset');
      setResendCooldown(60);
      setInfoMsg(
        res?.message ||
          'If an account exists with this email, a 6-digit reset code has been sent.'
      );
    } catch (err) {
      setErrorMsg(extractErrorMessage(err, 'Could not send reset code. Please try again.'));
    }
  };

  const handleResendCode = async () => {
    if (resendCooldown > 0 || isSendingCode) return;
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      await forgotPassword({ email: email.trim().toLowerCase() }).unwrap();
      setResendCooldown(60);
      setInfoMsg('A fresh 6-digit verification code has been sent to your email.');
    } catch (err) {
      setErrorMsg(extractErrorMessage(err, 'Please wait before requesting another code.'));
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    const cleanedOtp = otp.replace(/\D/g, '');
    if (cleanedOtp.length !== 6) {
      setErrorMsg('Please enter the 6-digit code sent to your email.');
      return;
    }
    if (newPassword.length < 8) {
      setErrorMsg('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg('New password and confirm password do not match.');
      return;
    }

    try {
      await resetPassword({
        email: email.trim().toLowerCase(),
        otp: cleanedOtp,
        new_password: newPassword,
        confirm_password: confirmPassword,
      }).unwrap();
      setStep('success');
    } catch (err) {
      setErrorMsg(
        extractErrorMessage(err, 'Invalid or expired reset code. Please check and try again.')
      );
    }
  };

  return (
    <div className="w-full max-w-[440px] bg-white border border-slate-200/90 rounded-3xl p-7 sm:p-9 shadow-xl shadow-slate-200/60 transition-all duration-300">
      {/* Brand Logo Header */}
      <div className="flex justify-center mb-6">
        <Logo variant="light" size="md" showTagline={true} />
      </div>

      {step === 'success' ? (
        <div className="text-center space-y-4 py-2 animate-in fade-in">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#84CC16] border border-emerald-200 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <h2 className="text-xl font-bold tracking-tight text-[#003366]">
            Password Reset Complete
          </h2>

          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
            Your password for{' '}
            <span className="font-semibold text-[#003366] font-mono">{email}</span>{' '}
            has been updated. You can now sign in with your new password.
          </p>

          <div className="pt-3">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold border-2 border-[#8BD81B] transition-all shadow-md active:scale-95"
            >
              <ArrowLeft className="w-4 h-4 text-[#8BD81B]" />
              <span>Sign In with New Password</span>
            </Link>
          </div>
        </div>
      ) : step === 'reset' ? (
        <>
          <div className="text-center space-y-1 mb-5">
            <h1 className="text-xl font-bold tracking-tight text-[#003366]">
              Enter Reset Code
            </h1>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Enter the 6-digit code sent to{' '}
              <span className="font-semibold text-[#003366] font-mono">{email}</span>{' '}
              and choose a new password.
            </p>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2 text-xs text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {infoMsg && !errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2 text-xs text-emerald-800">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#84CC16]" />
              <span>{infoMsg}</span>
            </div>
          )}

          <form onSubmit={handleResetPassword} className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-800">
                  6-Digit Verification Code
                </label>
                <button
                  type="button"
                  onClick={handleResendCode}
                  disabled={resendCooldown > 0 || isSendingCode}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#003366] hover:underline disabled:text-slate-400 disabled:no-underline cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>
                    {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend Code'}
                  </span>
                </button>
              </div>
              <div className="relative flex items-center">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Enter 6-digit OTP"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm font-mono tracking-widest placeholder:tracking-normal placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16] transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-800">
                New Password
              </label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  className="absolute right-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                >
                  {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-800">
                Confirm New Password
              </label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your new password"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="pt-1">
              <button
                type="submit"
                disabled={isResetting}
                className="w-full py-3 rounded-xl bg-[#003366] hover:bg-[#002244] text-white font-bold text-sm border-2 border-[#8BD81B] shadow-md hover:shadow-emerald-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {isResetting ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Reset Password</span>
                    <CheckCircle2 className="w-4 h-4 text-[#8BD81B]" />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={() => {
                setStep('request');
                setErrorMsg(null);
                setInfoMsg(null);
              }}
              className="font-semibold text-slate-500 hover:text-[#003366] cursor-pointer"
            >
              Change email
            </button>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 font-semibold text-slate-500 hover:text-[#003366] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </>
      ) : (
        <>
          <div className="text-center space-y-1 mb-6">
            <h1 className="text-xl font-bold tracking-tight text-[#003366]">
              Reset Your Password
            </h1>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Enter your registered email address and we&apos;ll send you a 6-digit reset code.
            </p>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2 text-xs text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleRequestCode} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-800">
                University Email Address
              </label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. sarah.tasnim@northsouth.edu"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16] transition-all"
                />
              </div>
            </div>

            <div className="pt-1">
              <button
                type="submit"
                disabled={isSendingCode}
                className="w-full py-3 rounded-xl bg-[#003366] hover:bg-[#002244] text-white font-bold text-sm border-2 border-[#8BD81B] shadow-md hover:shadow-emerald-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {isSendingCode ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Send Reset Code</span>
                    <Send className="w-4 h-4 text-[#8BD81B]" />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-100 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#003366] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </>
      )}
    </div>
  );
};
