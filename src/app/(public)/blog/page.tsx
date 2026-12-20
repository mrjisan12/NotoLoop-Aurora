import React from 'react';
import { Metadata } from 'next';
import { BlogIndexClient } from './_components/BlogIndexClient';

export const metadata: Metadata = {
  title: 'Academic Blog & Study Tips | Notoloop',
  description:
    'Latest articles, university midterm tips, exam preparation guides, and academic updates for Bangladeshi students.',
};

export default function BlogIndexPage() {
  return <BlogIndexClient />;
}
