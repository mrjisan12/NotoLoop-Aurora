import React, { Suspense } from 'react';
import { BlogDetailClient } from './BlogDetailClient';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

async function BlogPostContent({ params }: BlogPostPageProps) {
  const { slug } = await params;
  return <BlogDetailClient slug={slug} />;
}

export default function BlogPostPage(props: BlogPostPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 animate-pulse">
            <div className="h-4 w-32 rounded bg-slate-200" />
            <div className="h-10 w-3/4 rounded bg-slate-200" />
            <div className="aspect-[16/9] rounded-3xl bg-slate-200" />
            <div className="h-48 rounded-3xl bg-white border border-slate-200" />
          </div>
        </div>
      }
    >
      <BlogPostContent {...props} />
    </Suspense>
  );
}
