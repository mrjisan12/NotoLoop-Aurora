import React from 'react';
import { BlogDetailClient } from './BlogDetailClient';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  return <BlogDetailClient slug={slug} />;
}
