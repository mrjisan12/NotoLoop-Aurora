import React from 'react';
import { Metadata } from 'next';
import { AuthTabsCard } from '../_components/AuthTabsCard';

export const metadata: Metadata = {
  title: 'Sign In | NoteLoop Bangladesh',
  description:
    'Sign in to your NoteLoop account to manage your student store, access purchased notes, and browse resources.',
};

export default function LoginPage() {
  return <AuthTabsCard initialTab="signin" />;
}
