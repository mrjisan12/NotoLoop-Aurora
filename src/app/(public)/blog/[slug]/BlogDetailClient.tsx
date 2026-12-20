'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Clock,
  Calendar,
  ArrowRight,
  FileText,
  BookOpen,
} from 'lucide-react';
import { useGetBlogBySlugQuery } from '@/store/api/endpoints';
import { resolveMediaUrl } from '@/lib/apiConfig';

interface BlogDetailClientProps {
  slug: string;
}

export const BlogDetailClient: React.FC<BlogDetailClientProps> = ({ slug }) => {
  const { data: post, isLoading, isError } = useGetBlogBySlugQuery(slug);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 animate-pulse">
          <div className="h-4 w-32 rounded bg-slate-200" />
          <div className="h-10 w-3/4 rounded bg-slate-200" />
          <div className="aspect-[16/9] rounded-3xl bg-slate-200" />
          <div className="h-48 rounded-3xl bg-white border border-slate-200" />
        </div>
      </div>
    );
  }

  if (isError || !post) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] py-20 px-4">
        <div className="max-w-md mx-auto rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <BookOpen className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-black text-[#003366]">Article Not Found</h1>
          <p className="text-xs text-slate-500">
            This blog article may have been unpublished or removed by the author.
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#003366] text-white text-xs font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Blog</span>
          </Link>
        </div>
      </div>
    );
  }

  const coverSrc = resolveMediaUrl(post.cover_image_url);
  const authorAvatar = resolveMediaUrl(post.author.avatar_url);
  const publishedLabel = new Date(post.published_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <article className="min-h-screen bg-[#F8FAFC] py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#003366] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all articles</span>
          </Link>

          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#8BD81B]/20 text-[#166534] border border-[#8BD81B]/30">
            {post.category}
          </span>
        </div>

        {/* Title & Metadata */}
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#003366] tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-slate-200 text-xs text-slate-500">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#84CC16] bg-slate-100 flex items-center justify-center shrink-0">
                {authorAvatar ? (
                  <img
                    src={authorAvatar}
                    alt={post.author.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-xs font-bold text-[#003366]">
                    {post.author.name.slice(0, 1).toUpperCase()}
                  </span>
                )}
              </div>
              <div>
                <p className="font-bold text-slate-900 text-sm">
                  {post.author.name}
                </p>
                <p className="text-[11px] text-slate-500">
                  {post.author.role}
                  {post.author.university ? ` · ${post.author.university}` : ''}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {publishedLabel}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {post.read_time}
              </span>
            </div>
          </div>
        </div>

        {/* Featured Cover Image */}
        {coverSrc && (
          <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-lg border border-slate-200 bg-slate-100">
            <img
              src={coverSrc}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Article Body */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-sm space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
          <p className="text-base sm:text-lg font-medium text-slate-800 leading-relaxed border-l-4 border-[#84CC16] pl-4">
            {post.excerpt}
          </p>

          <div
            className="prose prose-slate max-w-none prose-headings:text-[#003366] prose-headings:font-black prose-a:text-[#003366] prose-a:underline prose-blockquote:border-l-[#84CC16] prose-blockquote:text-slate-600 prose-code:bg-slate-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-400 mr-1">Tags:</span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Related Posts */}
        {post.related_posts && post.related_posts.length > 0 && (
          <div className="space-y-4 pt-4">
            <h2 className="text-xl font-black text-[#003366]">Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {post.related_posts.map((rel) => {
                const relCover = resolveMediaUrl(rel.cover_image_url);
                return (
                  <Link
                    key={rel.id}
                    href={`/blog/${rel.slug}`}
                    className="rounded-2xl bg-white border border-slate-200 hover:border-[#84CC16] overflow-hidden shadow-xs transition-all flex flex-col"
                  >
                    <div className="aspect-[16/10] bg-slate-100 flex items-center justify-center overflow-hidden">
                      {relCover ? (
                        <img
                          src={relCover}
                          alt={rel.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <FileText className="w-8 h-8 text-slate-300" />
                      )}
                    </div>
                    <div className="p-4 space-y-1.5">
                      <span className="text-[10px] font-bold text-[#84CC16]">
                        {rel.category}
                      </span>
                      <h3 className="text-sm font-bold text-[#003366] line-clamp-2">
                        {rel.title}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#003366] pt-1">
                        <span>Read</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
