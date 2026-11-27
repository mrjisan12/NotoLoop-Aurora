'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import {
  Bot,
  Send,
  Paperclip,
  Sparkles,
  FileText,
  X,
  User,
  ArrowRight,
  RotateCcw,
  BookOpen,
  GraduationCap,
  Layers,
  HelpCircle,
} from 'lucide-react';
import { AI_SUGGESTION_PROMPTS } from '@/constants/mockData';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  attachedDoc?: string;
}

interface ChatCanvasProps {
  attachedPdf: string | null;
  onClearPdf: () => void;
  onOpenPdfModal: () => void;
}

export const ChatCanvas: React.FC<ChatCanvasProps> = ({
  attachedPdf,
  onClearPdf,
  onOpenPdfModal,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim() && !attachedPdf) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      attachedDoc: attachedPdf || undefined,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Look for matching prompt mock
    const matchedPrompt = AI_SUGGESTION_PROMPTS.find(
      (p) =>
        text.toLowerCase().includes(p.label.toLowerCase()) ||
        text.toLowerCase().includes(p.prompt.toLowerCase().slice(0, 15))
    );

    setTimeout(() => {
      let aiResponseText = '';

      if (matchedPrompt) {
        aiResponseText = matchedPrompt.response;
      } else if (text.toLowerCase().includes('mcq') || text.toLowerCase().includes('question')) {
        aiResponseText = AI_SUGGESTION_PROMPTS[1].response;
      } else if (text.toLowerCase().includes('summary') || text.toLowerCase().includes('summarize')) {
        aiResponseText = AI_SUGGESTION_PROMPTS[0].response;
      } else if (text.toLowerCase().includes('plan') || text.toLowerCase().includes('routine')) {
        aiResponseText = AI_SUGGESTION_PROMPTS[3].response;
      } else {
        aiResponseText = `I have analyzed your query for "${text.trim()}". \n\n**Academic Breakdown:**\n- **Core Concept:** Ensure you clearly outline the problem boundaries and initial constraints before deriving the solution.\n- **Common Midterm Pitfall:** Review previous batch rubrics; professors typically award 70% partial credit for step-by-step logic tracing even if the final calculation has small arithmetic slips.\n- **Recommended Next Step:** Would you like me to generate 5 high-yield practice questions or summarize the key formula cheat sheet for this topic?`;
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 900);
  };

  const handlePromptClick = (promptItem: (typeof AI_SUGGESTION_PROMPTS)[0]) => {
    handleSendMessage(promptItem.prompt);
  };

  return (
    <div className="flex-1 min-w-0 flex flex-col h-full bg-[#00172E] relative overflow-hidden transition-colors">
      {/* Background radial glow matching brand logo */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#009CD4]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#84CC16]/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Main Messages or Empty State Greeting */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6 max-w-4xl w-full mx-auto relative z-10">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-6 pt-6 pb-6">
            {/* Logo Mark Avatar */}
            <div className="relative group">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-tr from-[#009CD4] via-[#8BD81B] to-[#84CC16] p-1 shadow-2xl shadow-[#84CC16]/20 flex items-center justify-center transition-transform group-hover:scale-105">
                <div className="w-full h-full bg-[#002244] rounded-[22px] flex items-center justify-center p-3">
                  <Image
                    src="/notoloop-icon.png"
                    alt="NotoAI Tutor"
                    width={56}
                    height={56}
                    className="object-contain"
                  />
                </div>
              </div>
              <span className="absolute -bottom-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8BD81B] opacity-75" />
                <span className="relative inline-flex rounded-full h-4 w-4 bg-[#84CC16] border-2 border-[#00172E]" />
              </span>
            </div>

            {/* Greeting */}
            <div className="space-y-1.5 max-w-md">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Noto<span className="text-[#8BD81B]">AITutor</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Your 24/7 student-to-student academic tutor. Upload lecture slides,
                generate exam MCQs, or ask complex topic breakdowns.
              </p>
            </div>

            {/* 4 Quick Prompt Pills with modern SaaS styling */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl pt-2">
              {AI_SUGGESTION_PROMPTS.map((prompt) => (
                <button
                  key={prompt.id}
                  onClick={() => handlePromptClick(prompt)}
                  className="flex items-center justify-between p-4 rounded-2xl bg-[#002244]/80 hover:bg-[#002244] border border-[#003366] hover:border-[#8BD81B]/60 text-left transition-all duration-200 group shadow-lg cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#003366] text-[#009CD4] group-hover:text-[#8BD81B] flex items-center justify-center shrink-0 transition-colors">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-100 group-hover:text-white transition-colors">
                        {prompt.label}
                      </p>
                      <p className="text-[10px] text-slate-400 line-clamp-1">
                        Click to run analysis
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8BD81B] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>

            {/* Feature Highlights Row */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#002244] border border-[#003366]">
                <BookOpen className="w-3.5 h-3.5 text-[#8BD81B]" />
                Lecture Slides Reader
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#002244] border border-[#003366]">
                <GraduationCap className="w-3.5 h-3.5 text-[#009CD4]" />
                Midterm &amp; Final MCQs
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#002244] border border-[#003366]">
                <Layers className="w-3.5 h-3.5 text-amber-400" />
                7-Day Study Planner
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-6 pb-4">
            {/* Reset conversation button */}
            <div className="flex justify-end">
              <button
                onClick={() => setMessages([])}
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white px-3 py-1.5 rounded-xl bg-[#002244] border border-[#003366] hover:border-slate-500 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#8BD81B]" />
                <span>New Conversation</span>
              </button>
            </div>

            {/* Messages list */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 sm:gap-4 ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-[#009CD4] to-[#84CC16] p-0.5 shrink-0 shadow-md">
                    <div className="w-full h-full bg-[#002244] rounded-[10px] flex items-center justify-center p-1">
                      <Image
                        src="/notoloop-icon.png"
                        alt="NotoAI"
                        width={24}
                        height={24}
                        className="object-contain"
                      />
                    </div>
                  </div>
                )}

                <div
                  className={`max-w-[82%] sm:max-w-2xl rounded-2xl p-3 sm:p-5 text-xs sm:text-sm leading-relaxed shadow-xl break-words ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-[#003366] to-[#002B52] border border-[#009CD4]/40 text-white rounded-tr-sm'
                      : 'bg-[#002244] border border-[#003366] text-slate-200 rounded-tl-sm whitespace-pre-wrap font-sans'
                  }`}
                >
                  {msg.attachedDoc && (
                    <div className="mb-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#00172E] border border-[#8BD81B]/40 text-[11px] text-[#8BD81B] font-mono max-w-full">
                      <FileText className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{msg.attachedDoc}</span>
                    </div>
                  )}
                  <div>{msg.text}</div>
                  <span className="block text-[9px] text-slate-400 mt-2 text-right">
                    {msg.timestamp}
                  </span>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-[#003366] border border-[#009CD4]/50 flex items-center justify-center text-white shrink-0">
                    <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-200" />
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-3 items-center text-xs">
                <div className="w-9 h-9 rounded-xl bg-[#002244] border border-[#003366] flex items-center justify-center">
                  <Bot className="w-4 h-4 text-[#8BD81B] animate-spin" />
                </div>
                <div className="px-4 py-2.5 rounded-2xl bg-[#002244] border border-[#003366] text-slate-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8BD81B] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#009CD4] animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16] animate-bounce [animation-delay:0.4s]" />
                  <span className="text-[11px] text-slate-300 ml-1 font-medium">
                    NotoAITutor is analyzing your syllabus...
                  </span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Bottom Glowing Chat Input Area */}
      <div className="p-3 sm:p-6 bg-[#001D38]/95 border-t border-[#003366] max-w-4xl w-full mx-auto relative z-10">
        {/* Attached PDF badge */}
        {attachedPdf && (
          <div className="mb-2.5 inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#002244] border border-[#8BD81B]/50 text-xs text-[#8BD81B]">
            <FileText className="w-3.5 h-3.5" />
            <span className="truncate max-w-xs">{attachedPdf}</span>
            <button
              onClick={onClearPdf}
              className="text-slate-400 hover:text-white ml-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="relative flex items-center bg-[#002244] border border-[#003366] focus-within:border-[#009CD4] focus-within:ring-2 focus-within:ring-[#009CD4]/30 rounded-2xl p-1.5 shadow-2xl transition-all"
        >
          {/* Attach PDF button */}
          <button
            type="button"
            onClick={onOpenPdfModal}
            className="p-2.5 rounded-xl text-slate-400 hover:text-[#8BD81B] hover:bg-white/5 transition-colors cursor-pointer"
            title="Attach Course Slides / Notes"
          >
            <Paperclip className="w-4 h-4" />
          </button>

          {/* Text input */}
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask anything (e.g. 'Summarize CSE110')..."
            className="w-full min-w-0 bg-transparent px-2 sm:px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none"
          />

          {/* Send button */}
          <button
            type="submit"
            disabled={!inputValue.trim() && !attachedPdf}
            className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-r from-[#009CD4] via-[#8BD81B] to-[#84CC16] hover:brightness-110 flex items-center justify-center text-[#002244] shadow-md shadow-[#84CC16]/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer font-bold"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* Disclaimer caption */}
        <p className="text-[11px] text-slate-400 text-center mt-2.5">
          NotoAITutor analyzes verified student course materials. Empowering students across Bangladesh.
        </p>
      </div>
    </div>
  );
};
