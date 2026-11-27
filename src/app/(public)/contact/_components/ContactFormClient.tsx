'use client';

import React, { useState } from 'react';
import { User, Mail, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';

export const ContactFormClient: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [query, setQuery] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error' | 'info';
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !query.trim()) {
      setToast({
        message: 'Please fill in your name, email, and query.',
        type: 'error',
      });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setName('');
      setEmail('');
      setQuery('');
      setToast({
        message: 'Your message has been sent! We will get back to you soon.',
        type: 'success',
      });
    }, 600);
  };

  return (
    <>
      {submitted && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-emerald-950">
            <p className="font-bold">Thank you for contacting Notoloop!</p>
            <p className="text-emerald-800 mt-0.5">
              We have received your query and our team will reply to your email within 24 hours.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Name */}
          <div className="space-y-1.5">
            <label
              htmlFor="contact-name"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600"
            >
              Name
            </label>
            <div className="relative flex items-center">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16] focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label
              htmlFor="contact-email"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600"
            >
              Email
            </label>
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@university.edu"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16] focus:bg-white transition-all"
              />
            </div>
          </div>
        </div>

        {/* Query */}
        <div className="space-y-1.5">
          <label
            htmlFor="contact-query"
            className="block text-xs font-bold uppercase tracking-wider text-slate-600"
          >
            Query
          </label>
          <div className="relative">
            <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
            <textarea
              id="contact-query"
              name="query"
              rows={5}
              required
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Write your question, feedback, or support request..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16] focus:bg-white transition-all resize-y min-h-[120px]"
            />
          </div>
        </div>

        {/* Send Button */}
        <div className="pt-1 flex justify-end">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isSubmitting}
            className="w-full sm:w-auto min-w-[160px]"
          >
            <Send className="w-4 h-4 text-[#8BD81B]" />
            <span>Send</span>
          </Button>
        </div>
      </form>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
};

