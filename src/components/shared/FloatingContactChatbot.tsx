'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Bot,
  X,
  Send,
  Sparkles,
  ExternalLink,
  RotateCcw,
  BookOpen,
  Store,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useAppSelector } from '@/store/hooks';
import {
  useLazyGetMeQuery,
  useSubmitSuggestionMutation,
} from '@/store/api/endpoints';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
  links?: { label: string; href: string }[];
}

const RATING_EMOJIS = [
  { value: 1, label: 'Very Unsatisfied', color: '#C81E2B', ring: 'ring-[#C81E2B]/30' },
  { value: 2, label: 'Unsatisfied', color: '#EF4444', ring: 'ring-[#EF4444]/30' },
  { value: 3, label: 'Neutral', color: '#F97316', ring: 'ring-[#F97316]/30' },
  { value: 4, label: 'Satisfied', color: '#EAB308', ring: 'ring-[#EAB308]/30' },
  { value: 5, label: 'Very Satisfied', color: '#65C431', ring: 'ring-[#65C431]/30' },
] as const;

/** Interactive colored satisfaction emoji SVG matching levels 1..5. */
const SatisfactionEmoji: React.FC<{
  level: 1 | 2 | 3 | 4 | 5;
  color: string;
  className?: string;
}> = ({ level, color, className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <circle cx="24" cy="24" r="22" fill={color} />
    {level === 1 && (
      <>
        <path
          d="M12 16l7 3M36 16l-7 3"
          stroke="#111827"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="17" cy="21" r="2.7" fill="#111827" />
        <circle cx="31" cy="21" r="2.7" fill="#111827" />
        <path
          d="M16.5 34c2.2-3.5 12.8-3.5 15 0"
          fill="none"
          stroke="#111827"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </>
    )}
    {level === 2 && (
      <>
        <circle cx="17" cy="20" r="2.7" fill="#111827" />
        <circle cx="31" cy="20" r="2.7" fill="#111827" />
        <path
          d="M16.5 33.5c2.5-3.4 12.5-3.4 15 0"
          fill="none"
          stroke="#111827"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </>
    )}
    {level === 3 && (
      <>
        <circle cx="17" cy="20" r="2.7" fill="#111827" />
        <circle cx="31" cy="20" r="2.7" fill="#111827" />
        <path
          d="M16.5 31.5h15"
          stroke="#111827"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </>
    )}
    {level === 4 && (
      <>
        <circle cx="17" cy="19.5" r="2.7" fill="#111827" />
        <circle cx="31" cy="19.5" r="2.7" fill="#111827" />
        <path
          d="M16.5 29c2.4 3.8 12.6 3.8 15 0"
          fill="none"
          stroke="#111827"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </>
    )}
    {level === 5 && (
      <>
        <path
          d="M13.5 20.5c1.6-2.8 4.4-2.8 6 0M28.5 20.5c1.6-2.8 4.4-2.8 6 0"
          fill="none"
          stroke="#111827"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M15.5 27.5c1.8 6.8 15.2 6.8 17 0Z"
          fill="#111827"
        />
      </>
    )}
  </svg>
);

export const FloatingContactChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggestion Box States
  const [isSuggestionOpen, setIsSuggestionOpen] = useState(false);
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [suggestionText, setSuggestionText] = useState('');
  const [suggestionError, setSuggestionError] = useState<string | null>(null);
  const [suggestionSubmitted, setSuggestionSubmitted] = useState(false);
  const { isLoggedIn } = useAuth();
  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const [triggerGetMe] = useLazyGetMeQuery();
  const [submitSuggestion, { isLoading: isSubmittingSuggestion }] =
    useSubmitSuggestionMutation();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'bot',
      text: "Hello! 👋 I'm NotoLoop Chatbot, your 24/7 AI study companion. How can I help you today?",
      time: 'Just now',
      links: [
        { label: 'Browse Verified Notes', href: '/resources' },
        { label: 'Explore Student Stores', href: '/stores/sarah_cse' },
      ],
    },
  ]);

  const quickPrompts = [
    { label: '📚 Find CSE110 notes', query: 'Find NSU CSE110 lecture notes' },
    { label: '🎓 Search by University', query: 'Which universities have notes on Notoloop?' },
    { label: '💰 How to sell notes', query: 'How can I sell my lecture notes and get paid?' },
    { label: '⚡ Ask AI for exam prep', query: 'How does NotoAITutor help me ace exams?' },
  ];

  // Auto-scroll chat to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isTyping, isOpen]);

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setIsTyping(true);

    // Intelligent contextual response
    setTimeout(() => {
      const lower = text.toLowerCase();
      let botText = '';
      let botLinks: { label: string; href: string }[] | undefined = undefined;

      if (lower.includes('cse110') || lower.includes('cse 110') || lower.includes('nsu')) {
        botText =
          'We have highly-rated verified NSU CSE110 lecture notes, trace tables, solved past midterms, and finals uploaded by top sellers like Sarah Tasnim! Check out the complete study packs below.';
        botLinks = [
          { label: 'Open NSU CSE110 Complete Notes', href: '/resources/nsu-cse110-complete-notes' },
          { label: 'View Sarah’s Study Hub', href: '/stores/sarah_cse' },
        ];
      } else if (lower.includes('sell') || lower.includes('money') || lower.includes('bkash') || lower.includes('earn')) {
        botText =
          'Selling notes on Notoloop is super easy !.Create your student store in 2 minute, upload your content, Set your price ,once verified your content is ready for selling.';
        botLinks = [
          { label: 'Profile & Store Settings', href: '/account/profile' },
          { label: 'My Dashboard', href: '/account/dashboard' },
        ];
      } else if (lower.includes('university') || lower.includes('brac') || lower.includes('aiub') || lower.includes('iub') || lower.includes('du')) {
        botText =
          'Notoloop covers top universities across Bangladesh including NSU, BRAC University, IUB, AIUB, DU, EWU, and A-Level CAIE. You can filter all study materials directly by your campus syllabus!';
        botLinks = [
          { label: 'Browse by University', href: '/resources' },
          { label: 'Explore Free Resources', href: '/resources?price=free' },
        ];
      } else if (lower.includes('ai') || lower.includes('exam') || lower.includes('tutor') || lower.includes('prep')) {
        botText =
          'NotoAITutor is tuned to local university syllabi! You can generate 7-day study plans, summarize 50-page PDF slides into 1-page formula cheat sheets, and solve practice MCQs 24/7.';
        botLinks = [
          { label: 'Launch Full NotoAITutor', href: '/ai-chat' },
        ];
      } else {
        botText =
          "Thanks for asking! I can help you find verified syllabus-aligned lecture notes, formula cheat sheets, or help you start earning from your own study materials.";
        botLinks = [
          { label: 'Explore All Study Notes', href: '/resources' },
          // { label: 'Ask NotoAITutor AI', href: '/ai-chat' },
        ];
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        links: botLinks,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <>
      {/* 1. Floating Vertical Circle Buttons Stack (Right side, cleared above MobileNav on < sm) */}
      <aside
        aria-label="Floating support and contact options"
        className="fixed right-3 sm:right-6 bottom-20 sm:bottom-8 z-50 flex flex-col items-center gap-2.5 sm:gap-3"
      >
        {/* Top: NotoLoop Chatbot Circular Button */}
        <div className="relative group">
          <button
            type="button"
            onClick={() => {
              setIsOpen(!isOpen);
              setIsSuggestionOpen(false);
            }}
            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer active:scale-95 ${isOpen
              ? 'bg-rose-600 text-white rotate-90 shadow-rose-500/25'
              : 'bg-[#003366] text-white hover:bg-[#002244] border-2 border-[#8BD81B] shadow-emerald-500/20 hover:scale-110'
              }`}
            aria-label={isOpen ? 'Close NotoLoop Chatbot' : 'Open NotoLoop Chatbot'}
          >
            {isOpen ? (
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            ) : (
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center">
                <Image
                  src="/images/chatbot-icon.png"
                  alt="NotoLoop Chatbot"
                  width={36}
                  height={36}
                  className="w-full h-full object-contain filter drop-shadow-sm group-hover:scale-110 transition-transform"
                />
                <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-[#84CC16] border-2 border-[#003366] rounded-full animate-pulse" />
              </div>
            )}
          </button>

          {/* Tooltip */}
          {!isOpen && (
            <div className="absolute right-full top-1/2 -translate-y-1/2 mr-3 px-2.5 py-1 rounded-lg bg-[#003366] text-white text-[11px] font-bold shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center gap-1.5 border border-[#84CC16]/40">
              <Sparkles className="w-3 h-3 text-[#8BD81B]" />
              <span>NotoLoop Chatbot</span>
            </div>
          )}
        </div>

        {/* Middle: Facebook Messenger Circular Button */}
        <div className="relative group">
          <a
            href="https://m.me"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#0084FF] hover:bg-[#0073e6] text-white flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 shadow-blue-500/25"
            aria-label="Chat on Facebook Messenger"
          >
            <svg
              className="w-6 h-6 sm:w-7 sm:h-7 fill-white"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.914 1.455 5.518 3.736 7.205V22l3.39-1.86c.915.253 1.884.39 2.874.39 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.066 12.445l-2.556-2.727-4.992 2.727 5.492-5.83 2.62 2.727 4.928-2.727-5.492 5.83z" />
            </svg>
          </a>

          {/* Tooltip */}
          <div className="absolute right-full top-1/2 -translate-y-1/2 mr-3 px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-bold shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Messenger
          </div>
        </div>

        {/* Bottom: Suggestion Box Circular Button */}
        <div className="relative group">
          <button
            type="button"
            onClick={() => {
              setIsSuggestionOpen(!isSuggestionOpen);
              setIsOpen(false);
            }}
            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer active:scale-95 ${isSuggestionOpen
              ? 'bg-rose-600 text-white rotate-90 shadow-rose-500/25'
              : 'bg-white hover:bg-slate-50 text-[#003366] hover:scale-110 shadow-sky-500/20 border-2 border-[#009CD4] hover:border-[#84CC16]'
              }`}
            aria-label={isSuggestionOpen ? 'Close Suggestion Box' : 'Open Suggestion Box'}
          >
            {isSuggestionOpen ? (
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            ) : (
              <Image
                src="/images/suggestion-box-icon.png"
                alt="Suggestion Box"
                width={36}
                height={36}
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain group-hover:scale-110 transition-transform"
              />
            )}
          </button>

          {/* Tooltip */}
          {!isSuggestionOpen && (
            <div className="absolute right-full top-1/2 -translate-y-1/2 mr-3 px-2.5 py-1 rounded-lg bg-[#003366] text-white text-[11px] font-bold shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center gap-1.5 border border-[#84CC16]/40">
              <span className="w-4 h-4 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0">
                <Image
                  src="/images/suggestion-box-icon.png"
                  alt=""
                  width={14}
                  height={14}
                  className="w-full h-full object-contain"
                />
              </span>
              <span>Suggestion Box</span>
            </div>
          )}
        </div>
      </aside>

      {/* 2. Interactive NotoLoop Chatbot Popup Window */}
      {isOpen && (
        <div className="fixed right-3 sm:right-6 bottom-24 w-[calc(100vw-24px)] sm:w-[390px] h-[520px] max-h-[calc(100dvh-7.5rem)] bg-white rounded-3xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="bg-[#003366] px-4 py-3.5 text-white flex items-center justify-between border-b border-[#002244] shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full bg-white/10 p-1 shadow-md flex items-center justify-center shrink-0 border border-white/20 overflow-hidden">
                <Image
                  src="/images/chatbot-icon.png"
                  alt="NotoLoop Chatbot"
                  width={34}
                  height={34}
                  className="w-full h-full object-contain filter drop-shadow-xs"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#84CC16] border border-[#003366] rounded-full" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-black text-white leading-tight">
                    NotoLoop Chatbot
                  </h3>
                  <span className="px-1.5 py-0.2 rounded text-[9px] font-extrabold uppercase bg-[#8BD81B]/30 text-[#8BD81B]">
                    AI
                  </span>
                </div>
                <p className="text-[10px] text-slate-300 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] animate-pulse" />
                  <span>Online 24/7 · Study Companion</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <Link
                href="/ai-chat"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                title="Open full AI Tutor in new page"
              >
                <ExternalLink className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close Chatbot"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8FAFC]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start items-end'
                  }`}
              >
                {msg.sender === 'bot' && (
                  <div className="relative w-6 h-6 rounded-full overflow-hidden shrink-0 bg-white border border-slate-200 shadow-2xs mb-4 p-0.5">
                    <Image
                      src="/images/chatbot-icon.png"
                      alt="Chatbot"
                      width={22}
                      height={22}
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}
                <div
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'
                    } max-w-[85%]`}
                >
                  <div
                    className={`rounded-2xl px-3.5 py-2.5 text-xs font-medium leading-relaxed shadow-xs ${msg.sender === 'user'
                      ? 'bg-[#003366] text-white rounded-br-xs'
                      : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-xs'
                      }`}
                  >
                    <p>{msg.text}</p>

                    {/* Optional Quick Links in bot message */}
                    {msg.links && msg.links.length > 0 && (
                      <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-col gap-1.5">
                        {msg.links.map((link, idx) => (
                          <Link
                            key={idx}
                            href={link.href}
                            className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-emerald-50/70 hover:bg-emerald-100/70 text-[#003366] text-[11px] font-bold transition-colors"
                          >
                            <span>{link.label}</span>
                            <ArrowRight className="w-3 h-3 text-[#84CC16]" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 px-1">
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-2">
                <div className="relative w-6 h-6 rounded-full overflow-hidden shrink-0 bg-white border border-slate-200 shadow-2xs p-0.5">
                  <Image
                    src="/images/chatbot-icon.png"
                    alt="Chatbot"
                    width={22}
                    height={22}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3.5 py-2 rounded-2xl w-fit shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#009CD4] animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#003366] animate-bounce [animation-delay:0.4s]" />
                  <span className="text-[10px] text-slate-400 font-medium ml-1">
                    NotoLoop Chatbot is typing...
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Pills */}
          <div className="px-3 py-2 bg-white border-t border-slate-100 overflow-x-auto scrollbar-none flex items-center gap-1.5 shrink-0">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(prompt.query)}
                className="px-2.5 py-1 rounded-full bg-slate-50 hover:bg-emerald-50 hover:border-[#84CC16] border border-slate-200 text-[#003366] text-[10px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95"
              >
                {prompt.label}
              </button>
            ))}
          </div>

          {/* Input Box Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-slate-200/80 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask anything about notes, exams, or selling..."
              className="flex-1 px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16] transition-all"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim()}
              className="w-8 h-8 rounded-xl bg-[#003366] hover:bg-[#002244] disabled:opacity-40 text-white flex items-center justify-center transition-all cursor-pointer disabled:cursor-not-allowed shadow-xs active:scale-95 shrink-0"
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5 text-[#8BD81B]" />
            </button>
          </form>
        </div>
      )}

      {/* 3. Interactive Suggestion Box Popup Window */}
      {isSuggestionOpen && (
        <div className="fixed right-3 sm:right-6 bottom-24 w-[calc(100vw-24px)] sm:w-[390px] max-h-[calc(100dvh-7.5rem)] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-slate-200/90 flex flex-col z-50 animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="bg-[#003366] px-4 py-3.5 text-white flex items-center justify-between border-b border-[#002244] shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white p-1.5 flex items-center justify-center shrink-0 shadow-md border border-white/80">
                <Image
                  src="/images/suggestion-box-icon.png"
                  alt="Suggestion Box"
                  width={28}
                  height={28}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-sm font-black text-white leading-tight">
                  Suggestion Box
                </h3>
                <p className="text-[10px] text-slate-300 font-medium">
                  Share your feedback &amp; ideas with Notoloop
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsSuggestionOpen(false)}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close Suggestion Box"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 bg-[#F8FAFC]">
            {suggestionSubmitted ? (
              <div className="py-4 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-black text-[#003366]">
                    Thank you for your feedback!
                  </h4>

                </div>
                <div className="pt-2 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSuggestionSubmitted(false);
                      setRating(0);
                      setHoverRating(0);
                      setSuggestionText('');
                    }}
                    className="px-4 py-2 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    Send Another
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsSuggestionOpen(false)}
                    className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-all cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setSuggestionError(null);
                  const trimmed = suggestionText.trim();
                  if (rating === 0 || !trimmed) return;
                  if (trimmed.length < 2) {
                    setSuggestionError('Please enter at least 2 characters.');
                    return;
                  }
                  try {
                    if (isLoggedIn && !accessToken) {
                      await triggerGetMe().unwrap();
                    }
                    await submitSuggestion({
                      rating,
                      description: trimmed,
                    }).unwrap();
                    setSuggestionSubmitted(true);
                  } catch (err) {
                    const apiErr = err as { data?: { message?: string; detail?: string } };
                    setSuggestionError(
                      apiErr?.data?.message ||
                        apiErr?.data?.detail ||
                        'Could not submit suggestion. Please try again.'
                    );
                  }
                }}
                className="space-y-4"
              >
                {suggestionError && (
                  <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2 text-[11px] text-red-700">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{suggestionError}</span>
                  </div>
                )}
                {/* Interactive Emoji Rating */}
                <div className="space-y-2.5">
                  <h4 className="text-center text-base sm:text-lg font-extrabold text-[#003366] tracking-tight">
                    Rate Us
                  </h4>

                  <div className="bg-white p-3 rounded-2xl border border-slate-200 space-y-3">
                    {/* 5 Colored Emoji Buttons */}
                    <div className="flex items-center justify-between gap-1.5">
                      {RATING_EMOJIS.map((item) => {
                        const activeValue = hoverRating || rating;
                        const isSelected = rating === item.value;
                        const isHighlighted = activeValue === item.value;
                        const isDimmed = activeValue > 0 && !isHighlighted;

                        return (
                          <button
                            key={item.value}
                            type="button"
                            onClick={() => setRating(item.value)}
                            onMouseEnter={() => setHoverRating(item.value)}
                            onMouseLeave={() => setHoverRating(0)}
                            aria-label={`Rate ${item.label}`}
                            title={item.label}
                            className={`flex flex-col items-center gap-1 p-1 rounded-full transition-all duration-200 cursor-pointer ${isHighlighted
                              ? `scale-115 ring-4 ${item.ring}`
                              : 'hover:scale-110'
                              } ${isDimmed ? 'opacity-45 hover:opacity-90' : 'opacity-100'} ${isSelected ? 'drop-shadow-md' : ''
                              }`}
                          >
                            <SatisfactionEmoji
                              level={item.value}
                              color={item.color}
                              className="w-10 h-10 sm:w-11 sm:h-11"
                            />
                          </button>
                        );
                      })}
                    </div>

                    {/* 5-Color Spectrum Bar + Sliding Indicator */}
                    <div className="relative px-1 pt-0.5">
                      <div className="grid grid-cols-5 h-2 rounded-full overflow-hidden">
                        {RATING_EMOJIS.map((item) => (
                          <div
                            key={item.value}
                            style={{ backgroundColor: item.color }}
                            className="h-full"
                          />
                        ))}
                      </div>
                      {(hoverRating || rating) > 0 && (
                        <div
                          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-slate-400 shadow-md transition-all duration-200 pointer-events-none"
                          style={{
                            left: `${((hoverRating || rating) - 0.5) * 20}%`,
                          }}
                        />
                      )}
                    </div>

                    {/* Active Emotion Label */}
                    <p
                      className="text-center text-xs font-extrabold min-h-[16px] transition-colors"
                      style={{
                        color:
                          (hoverRating || rating) > 0
                            ? RATING_EMOJIS[(hoverRating || rating) - 1].color
                            : '#64748B',
                      }}
                    >
                      {(hoverRating || rating) > 0
                        ? RATING_EMOJIS[(hoverRating || rating) - 1].label
                        : 'Select an emoji to rate'}
                    </p>
                  </div>
                </div>

                {/* Suggestion Description */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="suggestion-description"
                    className="block text-xs font-bold text-[#003366]"
                  >
                    Suggestion Description *
                  </label>
                  <textarea
                    id="suggestion-description"
                    rows={4}
                    required
                    value={suggestionText}
                    onChange={(e) => setSuggestionText(e.target.value)}
                    placeholder="Share your feedback, feature ideas, or what we can improve..."
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16] transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={
                    rating === 0 || !suggestionText.trim() || isSubmittingSuggestion
                  }
                  className="w-full py-2.5 px-4 rounded-xl bg-[#003366] hover:bg-[#002244] disabled:opacity-45 text-white text-xs font-bold border border-[#8BD81B]/60 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:cursor-not-allowed shadow-sm active:scale-[0.99]"
                >
                  <Send className="w-3.5 h-3.5 text-[#8BD81B]" />
                  <span>
                    {isSubmittingSuggestion ? 'Sending...' : 'Submit Suggestion'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
