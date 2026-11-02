import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, Clock, Calendar, ArrowRight, Sparkles, Tag } from 'lucide-react';
import { BLOG_POSTS } from '@/constants/mockData';

export const metadata: Metadata = {
  title: 'Academic Blog & Study Tips | Notoloop',
  description:
    'Latest articles, university midterm tips, exam preparation guides, and academic updates for Bangladeshi students.',
};

export default function BlogIndexPage() {
  const featuredPost = BLOG_POSTS[0];
  const regularPosts = BLOG_POSTS.slice(1);

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Blog Header */}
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
            and guides to maximizing your student earnings on Notoloop.
          </p>
        </div>

        {/* Featured Blog Post */}
        {featuredPost && (
          <div className="rounded-3xl bg-white border border-slate-200/90 shadow-lg overflow-hidden group hover:border-[#84CC16] transition-all">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 relative aspect-[16/9] lg:aspect-auto min-h-[280px]">
                <Image
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover group-hover:scale-102 transition-transform duration-300"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#003366] text-white text-xs font-bold shadow-md">
                  Featured Guide
                </span>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="font-semibold text-[#84CC16]">
                      {featuredPost.category}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredPost.readTime}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {featuredPost.publishedAt}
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
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative w-9 h-9 rounded-full overflow-hidden border border-slate-200">
                      <Image
                        src={featuredPost.author.avatarUrl}
                        alt={featuredPost.author.name}
                        fill
                        sizes="36px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        {featuredPost.author.name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {featuredPost.author.university}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#003366] text-white text-xs font-bold hover:bg-[#002244] transition-colors"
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
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-xl font-bold text-[#003366]">Latest Articles</h3>
            <span className="text-xs font-semibold text-slate-500">
              {BLOG_POSTS.length} Guides Available
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularPosts.map((post) => (
              <article
                key={post.id}
                className="rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#84CC16] transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-103 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[#003366] text-[10px] font-bold shadow-xs">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                      <span>•</span>
                      <span>{post.publishedAt}</span>
                    </div>

                    <Link href={`/blog/${post.slug}`}>
                      <h4 className="text-base font-bold text-[#003366] group-hover:text-[#84CC16] transition-colors line-clamp-2">
                        {post.title}
                      </h4>
                    </Link>

                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="relative w-7 h-7 rounded-full overflow-hidden border border-slate-200">
                        <Image
                          src={post.author.avatarUrl}
                          alt={post.author.name}
                          fill
                          sizes="28px"
                          className="object-cover"
                        />
                      </div>
                      <span className="text-xs font-semibold text-slate-800">
                        {post.author.name}
                      </span>
                    </div>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-bold text-[#003366] group-hover:text-[#84CC16] flex items-center gap-1 transition-colors"
                    >
                      <span>Read</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

