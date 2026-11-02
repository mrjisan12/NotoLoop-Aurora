import React from 'react';
import { Metadata } from 'next';
import { CommunityClient } from './_components/CommunityClient';

export const metadata: Metadata = {
  title: 'Student Community & Peer Discussions | Notoloop',
  description:
    'Ask questions, share advice, and collaborate with peers across Bangladeshi universities on Notoloop.',
};

export default function CommunityPage() {
  return <CommunityClient />;
}

