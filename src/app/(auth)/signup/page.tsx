import React from 'react';
import { Metadata } from 'next';
import { AuthTabsCard } from '../_components/AuthTabsCard';

export const metadata: Metadata = {
  title: 'Create Account | NoteLoop Bangladesh',
  description:
    'Join NoteLoop to buy and sell university notes, access past exam materials, and build your student store.',
};

export default function SignupPage() {
  return <AuthTabsCard initialTab="signup" />;
}
