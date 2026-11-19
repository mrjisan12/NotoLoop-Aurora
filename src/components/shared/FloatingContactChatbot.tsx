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
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
  links?: { label: string; href: string }[];
}

export const FloatingContactChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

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
          'Selling notes on Notoloop is super easy! Create your Student Store in 2 minutes, upload your PDFs, set your price (e.g. ৳99 - ৳199), and receive instant payouts directly via bKash or Nagad with 0-minute delays!';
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
          { label: 'Ask NotoAITutor AI', href: '/ai-chat' },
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
      {/* 1. Floating Vertical Circle Buttons Stack (Right side) */}
      <aside 
        aria-label="Floating support and contact options"
        className="fixed right-4 sm:right-6 bottom-6 sm:bottom-8 z-50 flex flex-col items-center gap-2.5 sm:gap-3"
      >
        {/* Top: NotoLoop Chatbot Circular Button */}
        <div className="relative group">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer active:scale-95 ${
              isOpen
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

        {/* Bottom: WhatsApp Circular Button */}
        <div className="relative group">
          <a
            href="https://wa.me/8801700000000"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 shadow-emerald-500/25"
            aria-label="Chat on WhatsApp"
          >
            <svg
              className="w-6 h-6 sm:w-7 sm:h-7 fill-white"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
          </a>

          {/* Tooltip */}
          <div className="absolute right-full top-1/2 -translate-y-1/2 mr-3 px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-bold shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            WhatsApp
          </div>
        </div>
      </aside>

      {/* 2. Interactive NotoLoop Chatbot Popup Window */}
      {isOpen && (
        <div className="fixed right-4 sm:right-6 bottom-20 sm:bottom-24 w-[350px] sm:w-[390px] max-w-[calc(100vw-32px)] h-[540px] max-h-[82vh] bg-white rounded-3xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">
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
                className={`flex gap-2 ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start items-end'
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
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  } max-w-[85%]`}
                >
                  <div
                    className={`rounded-2xl px-3.5 py-2.5 text-xs font-medium leading-relaxed shadow-xs ${
                      msg.sender === 'user'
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
    </>
  );
};
