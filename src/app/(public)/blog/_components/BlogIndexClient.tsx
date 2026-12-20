'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Clock,
  Calendar,
  ArrowRight,
  Sparkles,
  Search,
  PenSquare,
  FileText,
} from 'lucide-react';
import { useGetBlogsQuery } from '@/store/api/endpoints';
import { resolveMediaUrl } from '@/lib/apiConfig';

const CATEGORIES = [
  'All',
  'Study Tips',
  'Exam Prep',
  'University Life',
  'Career & Skills',
  'Creator Guide',
];

function formatBlogDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export const BlogIndexClient: React.FC = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const { data, isLoading } = useGetBlogsQuery({
    search: search.trim() || undefined,
    category: category === 'All' ? undefined : category,
    limit: 24,
  });

  const posts = data?.items ?? [];
  const featuredPost = posts[0];
  const regularPosts = posts.slice(1);

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Blog Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#8BD81B]/20 text-[#166534] border border-[#8BD81B]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#84CC16]" />
              <span>Notoloop Insights &amp; Playbooks</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-[#003366] tracking-tight">
              Academic Blog &amp; Senior Tips
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Proven study habits, exam revision secrets from senior Dean&apos;s Listers,
              and guides written by students across Bangladesh.
            </p>
          </div>

          <Link
            href="/account/post-blog"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#003366] hover:bg-[#0B1B3D] text-white text-xs font-bold border-2 border-[#84CC16] shadow-sm transition-all shrink-0"
          >
            <PenSquare className="w-4 h-4 text-[#8BD81B]" />
            <span>Post A Blog</span>
          </Link>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  category === cat
                    ? 'bg-[#003366] text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[#84CC16]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles or tags..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-3xl bg-white border border-slate-200 p-5 space-y-4 animate-pulse"
              >
                <div className="aspect-[16/10] rounded-2xl bg-slate-200" />
                <div className="h-4 w-24 rounded bg-slate-200" />
                <div className="h-5 w-3/4 rounded bg-slate-200" />
                <div className="h-4 w-full rounded bg-slate-100" />
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <BookOpen className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-[#003366]">No blog articles yet</h2>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Be the first student to share study strategies, exam prep guides, or university tips with the NotoLoop community!
            </p>
            <div className="pt-2">
              <Link
                href="/account/post-blog"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#003366] text-white text-xs font-bold hover:bg-[#0B1B3D]"
              >
                <PenSquare className="w-3.5 h-3.5 text-[#84CC16]" />
                <span>Write the First Blog</span>
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Featured Blog Post */}
            {featuredPost && (
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-lg overflow-hidden group hover:border-[#84CC16] transition-all">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-7 relative aspect-[16/9] lg:aspect-auto min-h-[260px] bg-gradient-to-br from-[#002244] to-[#003366] flex items-center justify-center overflow-hidden">
                    {resolveMediaUrl(featuredPost.cover_image_url) ? (
                      <img
                        src={resolveMediaUrl(featuredPost.cover_image_url)!}
                        alt={featuredPost.title}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                      />
                    ) : (
                      <FileText className="w-16 h-16 text-white/25" />
                    )}
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#003366] text-white text-xs font-bold shadow-md">
                      {featuredPost.is_featured ? 'Featured Guide' : 'Latest Article'}
                    </span>
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-xs text-slate-500 flex-wrap">
                        <span className="font-semibold text-[#84CC16]">
                          {featuredPost.category}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {featuredPost.read_time}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatBlogDate(featuredPost.published_at)}
                        </span>
                      </div>

                      <Link href={`/blog/${featuredPost.slug}`}>
                        <h2 className="text-xl sm:text-2xl font-black text-[#003366] group-hover:text-[#84CC16] transition-colors leading-snug">
                          {featuredPost.title}
                        </h2>
                      </Link>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {featuredPost.excerpt}
                      </p>

                      {featuredPost.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {featuredPost.tags.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold"
                            >
                              #{t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center shrink-0">
                          {resolveMediaUrl(featuredPost.author.avatar_url) ? (
                            <img
                              src={resolveMediaUrl(featuredPost.author.avatar_url)!}
                              alt={featuredPost.author.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-xs font-bold text-[#003366]">
                              {featuredPost.author.name.slice(0, 1).toUpperCase()}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 truncate">
                            {featuredPost.author.name}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {featuredPost.author.university || featuredPost.author.role}
                          </p>
                        </div>
                      </div>

                      <Link
                        href={`/blog/${featuredPost.slug}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#003366] text-white text-xs font-bold hover:bg-[#002244] transition-colors shrink-0"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#8BD81B]" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Regular Articles Grid */}
            {regularPosts.length > 0 && (
              <div className="space-y-6 pt-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <h3 className="text-xl font-bold text-[#003366]">Latest Articles</h3>
                  <span className="text-xs font-semibold text-slate-500">
                    {data?.total ?? posts.length} Guides Available
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regularPosts.map((post) => {
                    const coverSrc = resolveMediaUrl(post.cover_image_url);
                    const authorAvatar = resolveMediaUrl(post.author.avatar_url);
                    return (
                      <article
                        key={post.id}
                        className="rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#84CC16] transition-all flex flex-col justify-between overflow-hidden group"
                      >
                        <div>
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#002244] to-[#003366] flex items-center justify-center">
                            {coverSrc ? (
                              <img
                                src={coverSrc}
                                alt={post.title}
                                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                              />
                            ) : (
                              <FileText className="w-10 h-10 text-white/25" />
                            )}
                            <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[#003366] text-[10px] font-bold shadow-xs">
                              {post.category}
                            </span>
                          </div>

                          <div className="p-5 space-y-2.5">
                            <div className="flex items-center gap-2 text-[11px] text-slate-400">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {post.read_time}
                              </span>
                              <span>•</span>
                              <span>{formatBlogDate(post.published_at)}</span>
                            </div>

                            <Link href={`/blog/${post.slug}`}>
                              <h4 className="text-base font-bold text-[#003366] group-hover:text-[#84CC16] transition-colors line-clamp-2">
                                {post.title}
                              </h4>
                            </Link>

                            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                              {post.excerpt}
                            </p>
                          </div>
                        </div>

                        <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                          <div className="flex items-center gap-2 min-w-0">
                            <div className="w-7 h-7 rounded-full overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                              {authorAvatar ? (
                                <img
                                  src={authorAvatar}
                                  alt={post.author.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <span className="text-[10px] font-bold text-[#003366]">
                                  {post.author.name.slice(0, 1).toUpperCase()}
                                </span>
                              )}
                            </div>
                            <span className="text-xs font-semibold text-slate-700 truncate">
                              {post.author.name}
                            </span>
                          </div>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="text-xs font-bold text-[#003366] hover:text-[#84CC16] inline-flex items-center gap-1 shrink-0"
                          >
                            <span>Read</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
