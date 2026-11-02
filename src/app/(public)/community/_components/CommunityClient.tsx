'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Users,
  MessageSquare,
  ThumbsUp,
  Sparkles,
  Plus,
  Search,
  CheckCircle2,
  Filter,
  GraduationCap,
  TrendingUp,
  Check,
  Send,
} from 'lucide-react';
import { COMMUNITY_QUESTIONS, UNIVERSITIES } from '@/constants/mockData';
import { CommunityQuestion } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

export const CommunityClient: React.FC = () => {
  const [questions, setQuestions] = useState<CommunityQuestion[]>(COMMUNITY_QUESTIONS);
  const [selectedUniversity, setSelectedUniversity] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [upvotedIds, setUpvotedIds] = useState<Record<string, boolean>>({});

  // Ask Question Modal State
  const [isAskModalOpen, setIsAskModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newUni, setNewUni] = useState('NSU');
  const [newCategory, setNewCategory] = useState<CommunityQuestion['category']>('Exam Prep');
  const [newTags, setNewTags] = useState('');

  const categories = ['All', 'Exam Prep', 'Course Advice', 'Study Groups', 'Notes Request'];

  const handleToggleUpvote = (id: string) => {
    setUpvotedIds((prev) => {
      const isUpvoted = !!prev[id];
      const nextState = { ...prev, [id]: !isUpvoted };

      setQuestions((qList) =>
        qList.map((q) => {
          if (q.id === id) {
            return {
              ...q,
              upvotes: isUpvoted ? q.upvotes - 1 : q.upvotes + 1,
            };
          }
          return q;
        })
      );

      return nextState;
    });
  };

  const handleCreateQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const parsedTags = newTags
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    const created: CommunityQuestion = {
      id: `q-${Date.now()}`,
      title: newTitle.trim(),
      content: newContent.trim() || 'No additional details provided.',
      author: {
        name: 'Sarah Tasnim',
        username: 'sarah_cse',
        avatarUrl:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        university: newUni,
        isVerified: true,
      },
      category: newCategory,
      university: newUni,
      upvotes: 1,
      answersCount: 0,
      createdAt: 'Just now',
      tags: parsedTags.length > 0 ? parsedTags : [newUni, newCategory],
    };

    setQuestions([created, ...questions]);
    setIsAskModalOpen(false);
    setNewTitle('');
    setNewContent('');
    setNewTags('');
  };

  const filteredQuestions = questions.filter((q) => {
    if (selectedUniversity !== 'All' && q.university !== selectedUniversity) {
      return false;
    }
    if (selectedCategory !== 'All' && q.category !== selectedCategory) {
      return false;
    }
    if (searchQuery.trim()) {
      const term = searchQuery.toLowerCase();
      const match =
        q.title.toLowerCase().includes(term) ||
        q.content.toLowerCase().includes(term) ||
        q.university.toLowerCase().includes(term) ||
        q.tags.some((t) => t.toLowerCase().includes(term));
      if (!match) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Community Hero Banner */}
        <div className="rounded-3xl bg-[#003366] text-white p-6 sm:p-10 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#84CC16]/15 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#009CD4]/20 rounded-full blur-[110px] pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#8BD81B]/20 text-[#8BD81B] border border-[#8BD81B]/30">
              <Users className="w-3.5 h-3.5" />
              <span>Peer Collaboration Hub · empowering students</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              Ask questions. Trade tips.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#84CC16] via-[#8BD81B] to-[#009CD4]">
                Ace exams together.
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
              Connect with fellow students across NSU, BRAC, IUB, AIUB, DU, and
              O/A-Levels. Share faculty grading insights, organize study groups,
              and request verified course notes.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setIsAskModalOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#84CC16] via-[#84CC16] to-[#8BD81B] text-[#003366] font-black text-xs sm:text-sm hover:brightness-105 transition-all shadow-md active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Ask a Question</span>
              </button>

              <Link
                href="/ai-chat"
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs sm:text-sm font-semibold transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#8BD81B]" />
                <span>Ask NotoAITutor Directly</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions by course code, university, topic (e.g. CSE115, BRAC MAT120)..."
                className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#84CC16] transition-all"
              />
            </div>

            {/* University Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-600 shrink-0">
                University:
              </span>
              <select
                value={selectedUniversity}
                onChange={(e) => setSelectedUniversity(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-[#003366] focus:outline-none focus:ring-2 focus:ring-[#84CC16] cursor-pointer"
              >
                <option value="All">All Universities</option>
                {UNIVERSITIES.map((u) => (
                  <option key={u.code} value={u.code}>
                    {u.code} ({u.name})
                  </option>
                ))}
                <option value="A-Level">A-Level (CAIE/Edexcel)</option>
              </select>
            </div>
          </div>

          {/* Category Pill Switcher */}
          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#003366] text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content: Questions Feed (Left 8 cols) + Side widgets (Right 4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Questions Feed */}
          <div className="lg:col-span-8 space-y-4">
            {filteredQuestions.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3">
                <Users className="w-10 h-10 text-slate-300 mx-auto" />
                <h3 className="text-lg font-bold text-[#003366]">
                  No questions match your filter
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Be the first student to ask a question or request notes for this
                  topic.
                </p>
                <button
                  onClick={() => setIsAskModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-[#003366] text-white text-xs font-bold"
                >
                  Ask Now
                </button>
              </div>
            ) : (
              filteredQuestions.map((q) => {
                const isUpvoted = !!upvotedIds[q.id];

                return (
                  <div
                    key={q.id}
                    className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs hover:border-[#84CC16] transition-all space-y-4"
                  >
                    {/* Header info */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="relative w-8 h-8 rounded-full overflow-hidden border border-slate-200">
                          <Image
                            src={q.author.avatarUrl}
                            alt={q.author.name}
                            fill
                            sizes="32px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-slate-900">
                              {q.author.name}
                            </span>
                            {q.author.isVerified && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#84CC16]" />
                            )}
                          </div>
                          <span className="text-[11px] text-slate-400">
                            @{q.author.username} · {q.createdAt}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                          {q.university}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#8BD81B]/20 text-[#15803D]">
                          {q.category}
                        </span>
                      </div>
                    </div>

                    {/* Question Content */}
                    <div className="space-y-1.5">
                      <h3 className="text-base sm:text-lg font-bold text-[#003366] leading-snug">
                        {q.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {q.content}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {q.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-md bg-slate-50 text-[10px] font-semibold text-slate-500 border border-slate-200/60"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>

                    {/* Footer Actions: Upvote & Answers count */}
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleToggleUpvote(q.id)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            isUpvoted
                              ? 'bg-[#84CC16] text-white shadow-xs'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                          }`}
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>{q.upvotes}</span>
                        </button>

                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                          <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                          <span>{q.answersCount} Answers</span>
                        </div>
                      </div>

                      <Link
                        href={`/resources?search=${encodeURIComponent(q.university)}`}
                        className="text-xs font-bold text-[#009CD4] hover:text-[#0369A1] transition-colors"
                      >
                        Find related notes →
                      </Link>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right Sidebar Widgets */}
          <div className="lg:col-span-4 space-y-6">
            {/* 1. Senior Contributors Leaderboard */}
            <div className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#84CC16]" />
                <h4 className="text-sm font-bold text-[#003366]">
                  Top Community Mentors
                </h4>
              </div>

              <div className="space-y-3">
                {[
                  {
                    name: 'Sarah Tasnim',
                    uni: 'NSU · CSE',
                    score: '1,420 pts',
                    avatar:
                      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
                  },
                  {
                    name: 'Ahmed Rafiq',
                    uni: 'BRAC · CSE',
                    score: '1,180 pts',
                    avatar:
                      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
                  },
                  {
                    name: 'Nusrat Jahan',
                    uni: 'IUB · BBA',
                    score: '940 pts',
                    avatar:
                      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
                  },
                ].map((m, i) => (
                  <div
                    key={m.name}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono font-bold text-slate-400 w-4">
                        #{i + 1}
                      </span>
                      <div className="relative w-8 h-8 rounded-full overflow-hidden border border-slate-200 shrink-0">
                        <Image
                          src={m.avatar}
                          alt={m.name}
                          fill
                          sizes="32px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{m.name}</p>
                        <p className="text-[10px] text-slate-400">{m.uni}</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[#84CC16] font-bold text-[10px]">
                      {m.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Active Campus Discord / WhatsApp Study Rooms */}
            <div className="bg-[#003366] text-white rounded-3xl p-5 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-[#8BD81B]">
                <Users className="w-4 h-4" />
                <h4 className="text-xs font-bold uppercase tracking-wider">
                  Campus Study Rooms
                </h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Join our peer study lobbies on Discord to solve midterms together in
                real-time.
              </p>
              <div className="space-y-2 pt-1">
                <a
                  href="https://discord.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center justify-between transition-colors"
                >
                  <span>NSU CSE Midterm Sprint</span>
                  <span className="text-[10px] text-emerald-400">142 Online</span>
                </a>
                <a
                  href="https://discord.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center justify-between transition-colors"
                >
                  <span>BRAC BBA Midterm Lobby</span>
                  <span className="text-[10px] text-emerald-400">89 Online</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ask Question Modal */}
      <Modal
        isOpen={isAskModalOpen}
        onClose={() => setIsAskModalOpen(false)}
        title="Ask the Student Community"
        description="Get answers, exam advice, and verified lecture notes from senior students across Bangladesh."
        maxWidth="lg"
      >
        <form onSubmit={handleCreateQuestion} className="space-y-4 pt-1">
          {/* Question Title */}
          <div className="space-y-1.5">
            <label className="flex items-center justify-between text-xs font-bold text-[#003366]">
              <span>Question Title <span className="text-rose-500">*</span></span>
              <span className="text-[10px] text-slate-400 font-normal">Keep it descriptive</span>
            </label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Does anyone have Spring 2025 CSE110 midterm question solutions?"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-[#003366]/15 transition-all"
            />
          </div>

          {/* University & Topic Category Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#003366]">
                University <span className="text-rose-500">*</span>
              </label>
              <select
                value={newUni}
                onChange={(e) => setNewUni(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-semibold focus:bg-white focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-[#003366]/15 transition-all cursor-pointer"
              >
                {UNIVERSITIES.map((u) => (
                  <option key={u.code} value={u.code}>
                    {u.code} — {u.fullName}
                  </option>
                ))}
                <option value="A-Level">A-Level / High School</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#003366]">
                Topic Category <span className="text-rose-500">*</span>
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-semibold focus:bg-white focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-[#003366]/15 transition-all cursor-pointer"
              >
                <option value="Exam Prep">Exam Prep &amp; Past Papers</option>
                <option value="Course Advice">Course &amp; Faculty Advice</option>
                <option value="Study Groups">Study Groups &amp; Sprints</option>
                <option value="Notes Request">Notes &amp; Slide Request</option>
                <option value="General">General Academic Discussion</option>
              </select>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-1.5">
            <label className="flex items-center justify-between text-xs font-bold text-[#003366]">
              <span>Details or Specific Requirements</span>
              <span className="text-[10px] text-slate-400 font-normal">Mention professor, course code, doubts</span>
            </label>
            <textarea
              rows={4}
              required
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Provide more context (e.g. Which topics you are struggling with, specific professor section, or what type of notes you need)..."
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-[#003366]/15 transition-all resize-none"
            />
          </div>

          {/* Tags */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#003366]">
              Tags <span className="text-[10px] text-slate-400 font-normal">(Comma separated)</span>
            </label>
            <input
              type="text"
              value={newTags}
              onChange={(e) => setNewTags(e.target.value)}
              placeholder="e.g. CSE110, Midterm, Recursion, Pointer"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:bg-white focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-[#003366]/15 transition-all"
            />
          </div>

          {/* Modal Action Buttons */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsAskModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" className="gap-2 px-6">
              <Send className="w-4 h-4 text-[#8BD81B]" />
              <span>Post Question</span>
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

