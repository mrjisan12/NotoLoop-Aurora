import React from 'react';
import { Metadata } from 'next';
import { ForgotPasswordForm } from './_components/ForgotPasswordForm';

export const metadata: Metadata = {
  title: 'Reset Password | NoteLoop Bangladesh',
  description: 'Reset your NoteLoop student account password.',
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}

