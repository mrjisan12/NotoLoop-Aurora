'use client';

import React, { useState, useRef, useEffect } from 'react';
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
      (p) => text.toLowerCase().includes(p.label.toLowerCase()) || text.toLowerCase().includes(p.prompt.toLowerCase().slice(0, 15))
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
        aiResponseText = `I have analyzed your request regarding "${text.trim()}". \n\nHere are the top key pointers from your semester curriculum:\n- **Core Definition:** Make sure to differentiate foundational definitions and boundary conditions.\n- **Common Exam Trap:** Review previous year grading rubrics; partial marks are given for step-by-step logic tracing even if the final algebraic arithmetic differs.\n- **Recommended Next Step:** Would you like me to generate 5 practice questions or summarize the key formula sheet for this?`;
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const handlePromptClick = (promptItem: typeof AI_SUGGESTION_PROMPTS[0]) => {
    handleSendMessage(promptItem.prompt);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#0B091B] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Messages or Empty State Greeting */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6 max-w-4xl w-full mx-auto">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-6 pt-10 pb-4">
            {/* Robot Avatar */}
            <div className="relative">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-violet-400 p-1 shadow-2xl shadow-purple-600/50 flex items-center justify-center animate-pulse">
                <div className="w-full h-full bg-[#110E2D] rounded-[22px] flex items-center justify-center">
                  <Bot className="w-10 h-10 sm:w-12 sm:h-12 text-purple-400" />
                </div>
              </div>
            </div>

            {/* Greeting */}
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Loop<span className="text-purple-400">AI</span>
              </h2>
              <p className="text-sm text-slate-400">
                Ask anything. Study smarter.
              </p>
            </div>

            {/* 4 Quick Prompt Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md pt-2">
              {AI_SUGGESTION_PROMPTS.map((prompt) => (
                <button
                  key={prompt.id}
                  onClick={() => handlePromptClick(prompt)}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-[#141133] hover:bg-[#1C1844] border border-purple-500/25 hover:border-purple-400/50 text-left transition-all group shadow-md cursor-pointer"
                >
                  <span className="text-xs font-semibold text-slate-200 group-hover:text-white">
                    {prompt.label}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6 pb-4">
            {/* Reset conversation button */}
            <div className="flex justify-end">
              <button
                onClick={() => setMessages([])}
                className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-white px-2.5 py-1 rounded-lg bg-white/5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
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
                  <div className="w-8 h-8 rounded-xl bg-purple-600/30 border border-purple-500/40 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-purple-300" />
                  </div>
                )}

                <div
                  className={`max-w-2xl rounded-2xl p-4 sm:p-5 text-xs sm:text-sm leading-relaxed shadow-lg ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-tr-sm'
                      : 'bg-[#141133] border border-purple-500/25 text-slate-200 rounded-tl-sm whitespace-pre-wrap font-sans'
                  }`}
                >
                  {msg.attachedDoc && (
                    <div className="mb-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/30 border border-white/10 text-[11px] text-purple-200">
                      <FileText className="w-3 h-3" />
                      <span>{msg.attachedDoc}</span>
                    </div>
                  )}
                  <div>{msg.text}</div>
                  <span className="block text-[9px] text-slate-400/80 mt-2 text-right">
                    {msg.timestamp}
                  </span>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-purple-500 flex items-center justify-center text-white shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-3 items-center text-purple-400 text-xs">
                <div className="w-8 h-8 rounded-xl bg-purple-600/30 border border-purple-500/40 flex items-center justify-center">
                  <Bot className="w-4 h-4 animate-spin text-purple-300" />
                </div>
                <div className="px-4 py-2.5 rounded-xl bg-[#141133] border border-purple-500/20 text-slate-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce [animation-delay:0.4s]" />
                  <span className="text-[11px] text-slate-400 ml-1">LoopAI is analyzing notes...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Bottom Glowing Chat Input Area */}
      <div className="p-4 sm:p-6 bg-[#0D0B21]/90 border-t border-purple-900/40 max-w-4xl w-full mx-auto">
        {/* Attached PDF badge */}
        {attachedPdf && (
          <div className="mb-2 inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#19153a] border border-purple-500/40 text-xs text-purple-300">
            <FileText className="w-3.5 h-3.5 text-purple-400" />
            <span className="truncate max-w-xs">{attachedPdf}</span>
            <button
              onClick={onClearPdf}
              className="text-slate-400 hover:text-white ml-1"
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
          className="relative flex items-center bg-[#151235] border border-purple-500/40 focus-within:border-purple-400 focus-within:ring-2 focus-within:ring-purple-500/30 rounded-2xl p-1.5 shadow-2xl transition-all"
        >
          {/* Attach PDF button */}
          <button
            type="button"
            onClick={onOpenPdfModal}
            className="p-2.5 rounded-xl text-slate-400 hover:text-purple-300 hover:bg-white/5 transition-colors cursor-pointer"
            title="Attach Course PDF"
          >
            <Paperclip className="w-4 h-4" />
          </button>

          {/* Text input */}
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask a question..."
            className="w-full bg-transparent px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none"
          />

          {/* Send button */}
          <button
            type="submit"
            disabled={!inputValue.trim() && !attachedPdf}
            className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 flex items-center justify-center text-white shadow-md shadow-purple-600/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* Disclaimer caption */}
        <p className="text-[11px] text-slate-500 text-center mt-2.5">
          You can upload PDFs and ask questions about them.
        </p>
      </div>
    </div>
  );
};

