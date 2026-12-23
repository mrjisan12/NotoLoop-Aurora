'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  PenSquare,
  Sparkles,
  Tag,
  X,
  ImagePlus,
  Send,
  Eye,
  Pencil,
  Trash2,
  Clock,
  Calendar,
  AlertCircle,
  CheckCircle2,
  FileText,
  Plus,
  ArrowLeft,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { ProfileIncompleteModal } from '@/components/shared/ProfileIncompleteModal';
import { getProfileCompletion } from '@/lib/profileCompletion';
import {
  useCreateMyBlogMutation,
  useDeleteMyBlogMutation,
  useGetMyBlogsQuery,
  useUpdateMyBlogMutation,
} from '@/store/api/endpoints';
import { BlogPostRead } from '@/types/api';
import { resolveMediaUrl } from '@/lib/apiConfig';
import { RichTextEditor } from './RichTextEditor';
import { Button } from '@/components/ui/Button';

const BLOG_CATEGORIES = [
  'Study Tips',
  'Exam Prep',
  'University Life',
  'Career & Skills',
  'Creator Guide',
];

const SUGGESTED_TAGS = [
  'NSU',
  'BRACU',
  'BUET',
  'Midterm',
  'Finals',
  'StudyTips',
  'NoteTaking',
  'Programming',
];

export const PostBlogManager: React.FC = () => {
  const { user } = useAuth();
  const formTopRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: myBlogs = [], isLoading } = useGetMyBlogsQuery();
  const [createBlog, { isLoading: isCreating }] = useCreateMyBlogMutation();
  const [updateBlog, { isLoading: isUpdating }] = useUpdateMyBlogMutation();
  const [deleteBlog, { isLoading: isDeleting }] = useDeleteMyBlogMutation();

  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPostRead | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Study Tips');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [isPublished, setIsPublished] = useState(true);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [profileGateOpen, setProfileGateOpen] = useState(false);

  const isSaving = isCreating || isUpdating;

  const resetForm = () => {
    setEditingPost(null);
    setTitle('');
    setCategory('Study Tips');
    setExcerpt('');
    setContent('');
    setTags([]);
    setTagInput('');
    setIsPublished(true);
    setCoverFile(null);
    setCoverPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleStartCreate = () => {
    if (!getProfileCompletion(user).isComplete) {
      setProfileGateOpen(true);
      return;
    }
    resetForm();
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsComposerOpen(true);
    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleStartEdit = (post: BlogPostRead) => {
    setEditingPost(post);
    setTitle(post.title);
    setCategory(post.category || 'Study Tips');
    setExcerpt(post.excerpt || '');
    setContent(post.content || '');
    setTags(post.tags || []);
    setIsPublished(post.is_published);
    setCoverFile(null);
    setCoverPreview(resolveMediaUrl(post.cover_image_url));
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsComposerOpen(true);
    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const addTag = (raw: string) => {
    const cleaned = raw.trim().replace(/^#+/, '').replace(/\s+/g, ' ').slice(0, 30);
    if (!cleaned) return;
    if (tags.length >= 8) return;
    if (tags.some((t) => t.toLowerCase() === cleaned.toLowerCase())) return;
    setTags((prev) => [...prev, cleaned]);
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(tagInput);
      setTagInput('');
    } else if (e.key === 'Backspace' && !tagInput && tags.length > 0) {
      setTags((prev) => prev.slice(0, -1));
    }
  };

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverFile(file);
    const objectUrl = URL.createObjectURL(file);
    setCoverPreview(objectUrl);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (title.trim().length < 4) {
      setErrorMsg('Please enter a blog title (at least 4 characters).');
      return;
    }
    const plainContent = content.replace(/<[^>]+>/g, ' ').trim();
    if (plainContent.length < 20) {
      setErrorMsg('Please write at least 20 characters in the blog content.');
      return;
    }

    const pendingTags = [...tags];
    if (tagInput.trim()) {
      const extra = tagInput.trim().replace(/^#+/, '');
      if (extra && !pendingTags.some((t) => t.toLowerCase() === extra.toLowerCase())) {
        pendingTags.push(extra);
      }
      setTagInput('');
    }

    const formData = new FormData();
    formData.append('title', title.trim());
    formData.append('category', category);
    formData.append('excerpt', excerpt.trim());
    formData.append('content', content);
    formData.append('tags', JSON.stringify(pendingTags));
    formData.append('is_published', isPublished ? 'true' : 'false');
    if (coverFile) {
      formData.append('cover_image', coverFile);
    }

    try {
      if (editingPost) {
        await updateBlog({ blogId: editingPost.id, formData }).unwrap();
        setSuccessMsg('Blog article updated successfully!');
      } else {
        await createBlog(formData).unwrap();
        setSuccessMsg(
          isPublished
            ? 'Your blog article is now live on NotoLoop Blog!'
            : 'Blog draft saved!'
        );
      }
      resetForm();
      setIsComposerOpen(false);
    } catch (err) {
      const apiErr = err as { data?: { message?: string; detail?: string } };
      setErrorMsg(
        apiErr?.data?.message ||
          apiErr?.data?.detail ||
          'Could not save blog article. Please try again.'
      );
    }
  };

  const handleDelete = async (blogId: number) => {
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      await deleteBlog(blogId).unwrap();
      if (editingPost?.id === blogId) {
        resetForm();
      }
      setConfirmDeleteId(null);
      setSuccessMsg('Blog article deleted.');
    } catch (err) {
      const apiErr = err as { data?: { message?: string; detail?: string } };
      setErrorMsg(apiErr?.data?.message || 'Could not delete blog article.');
    }
  };

  return (
    <div ref={formTopRef} className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#0B1B3D] tracking-tight">
            {isComposerOpen
              ? editingPost
                ? 'Edit Blog Article'
                : 'Write a New Blog'
              : 'My Blog Articles'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {isComposerOpen
              ? 'Write with the rich text editor, add relevant tags, and publish to NotoLoop Blog.'
              : 'Manage your published articles and drafts, or write a new blog post.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#84CC16] text-[#003366] text-xs font-bold shadow-2xs transition-all flex-1 sm:flex-initial"
          >
            <Sparkles className="w-4 h-4 text-[#84CC16]" />
            <span>View Public Blog</span>
          </Link>

          {isComposerOpen ? (
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => {
                resetForm();
                setIsComposerOpen(false);
                setErrorMsg(null);
              }}
              className="gap-1.5 flex-1 sm:flex-initial justify-center"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to My Blogs</span>
            </Button>
          ) : (
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={handleStartCreate}
              className="gap-1.5 flex-1 sm:flex-initial justify-center"
            >
              <Plus className="w-4 h-4" />
              <span>Write a New Blog</span>
            </Button>
          )}
        </div>
      </div>

      {/* Feedback Alerts */}
      {errorMsg && (
        <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}
      {successMsg && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-800">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#84CC16]" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Blog Composer Card (shown when Create or Edit is active) */}
      {isComposerOpen ? (
        <form
          onSubmit={handleSubmit}
          className="p-5 sm:p-7 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-5"
        >
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#ECF9D6] text-[#003366] flex items-center justify-center">
              <PenSquare className="w-4 h-4 text-[#84CC16]" />
            </div>
            <h2 className="text-sm sm:text-base font-extrabold text-[#003366]">
              {editingPost ? `Editing: ${editingPost.title}` : 'Write a New Article'}
            </h2>
          </div>
          {editingPost && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        {/* Title & Category */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">
              Blog Title *
            </label>
            <input
              type="text"
              required
              maxLength={220}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. How I Scored A+ in CSE110 Using Active Recall"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
            >
              {BLOG_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Cover Image & Short Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">
              Cover Image (Optional)
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="relative h-28 rounded-2xl border-2 border-dashed border-slate-200 hover:border-[#84CC16] bg-slate-50 flex flex-col items-center justify-center overflow-hidden cursor-pointer transition-colors"
            >
              {coverPreview ? (
                <img
                  src={coverPreview}
                  alt="Cover preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center px-3 space-y-1">
                  <ImagePlus className="w-5 h-5 text-slate-400 mx-auto" />
                  <p className="text-[11px] font-semibold text-slate-500">
                    Click to upload cover (JPG/PNG/WebP)
                  </p>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                onChange={handleCoverChange}
                className="hidden"
              />
            </div>
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">
              Short Summary / Excerpt (Optional)
            </label>
            <textarea
              rows={4}
              maxLength={500}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Write a 1–2 sentence summary shown on the blog card (auto-generated if left blank)..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16] resize-none"
            />
          </div>
        </div>

        {/* Rich Text Editor */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700">
            Article Content *
          </label>
          <RichTextEditor value={content} onChange={setContent} />
        </div>

        {/* Tags Input Below Editor */}
        <div className="space-y-2">
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
            <Tag className="w-3.5 h-3.5 text-[#84CC16]" />
            <span>Tags (Press Enter or comma to add, up to 8)</span>
          </label>

          <div className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 focus-within:bg-white focus-within:ring-2 focus-within:ring-[#84CC16]">
            {tags.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#003366] text-white text-xs font-bold"
              >
                <span>#{t}</span>
                <button
                  type="button"
                  onClick={() => setTags((prev) => prev.filter((item) => item !== t))}
                  aria-label={`Remove tag ${t}`}
                  className="hover:text-[#8BD81B] cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
              placeholder={tags.length < 8 ? 'Add a tag (e.g. NSU, Midterm)...' : 'Max 8 tags reached'}
              disabled={tags.length >= 8}
              className="flex-1 min-w-[160px] bg-transparent px-1.5 py-1 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-slate-400">Suggestions:</span>
            {SUGGESTED_TAGS.filter(
              (s) => !tags.some((t) => t.toLowerCase() === s.toLowerCase())
            ).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => addTag(s)}
                className="px-2 py-0.5 rounded-full bg-slate-100 hover:bg-[#ECF9D6] text-slate-600 hover:text-[#003366] text-[11px] font-semibold transition-colors cursor-pointer"
              >
                + #{s}
              </button>
            ))}
          </div>
        </div>

        {/* Publish Toggle & Submit */}
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-[#003366] focus:ring-[#84CC16]"
            />
            <span>Publish immediately on NotoLoop Blog (uncheck to save as Draft)</span>
          </label>

          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={isSaving}
            className="gap-2 w-full sm:w-auto justify-center"
          >
            <Send className="w-4 h-4" />
            <span>
              {isSaving
                ? 'Saving...'
                : editingPost
                  ? 'Update Blog'
                  : isPublished
                    ? 'Post Blog'
                    : 'Save Draft'}
            </span>
          </Button>
        </div>
      </form>
      ) : (
      /* My Blog Articles List (initial view) */
      <div className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-black text-[#0B1B3D]">
              All Posted &amp; Draft Blogs ({myBlogs.length})
            </h2>
            <p className="text-xs text-slate-500">
              View, edit, or delete articles you have written.
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="h-24 rounded-2xl bg-slate-100 animate-pulse"
              />
            ))}
          </div>
        ) : myBlogs.length === 0 ? (
          <div className="py-10 text-center space-y-3">
            <p className="text-xs text-slate-400">
              You haven&apos;t posted any blog articles yet.
            </p>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={handleStartCreate}
              className="gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Write Your First Blog</span>
            </Button>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {myBlogs.map((post) => {
              const thumb = resolveMediaUrl(post.cover_image_url);
              const dateLabel = new Date(post.published_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              });
              return (
                <div
                  key={post.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-16 h-14 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                      {thumb ? (
                        <img
                          src={thumb}
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <FileText className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            post.is_published
                              ? 'bg-lime-50 text-lime-800 border border-lime-200'
                              : 'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}
                        >
                          {post.is_published ? 'Published' : 'Draft'}
                        </span>
                        <span className="text-[11px] font-semibold text-[#003366]">
                          {post.category}
                        </span>
                        <span className="text-[11px] text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.read_time}
                        </span>
                        <span className="text-[11px] text-slate-400 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {dateLabel}
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-[#0B1B3D] truncate">
                        {post.title}
                      </h3>

                      {post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {post.tags.map((t) => (
                            <span
                              key={t}
                              className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold"
                            >
                              #{t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {post.is_published && (
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={() => handleStartEdit(post)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-[#003366] hover:bg-slate-50 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>

                    {confirmDeleteId === post.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleDelete(post.id)}
                          disabled={isDeleting}
                          className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1.5 rounded-lg text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(post.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-bold text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      )}
      <ProfileIncompleteModal
        open={profileGateOpen}
        onClose={() => setProfileGateOpen(false)}
        actionLabel="write or publish blog articles"
      />
    </div>
  );
};
