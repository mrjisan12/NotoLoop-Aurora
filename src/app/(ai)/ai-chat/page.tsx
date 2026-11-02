import React from 'react';
import { Metadata } from 'next';
import { AiChatClient } from './_components/AiChatClient';

export const metadata: Metadata = {
  title: 'LoopAI | 24/7 AI Study Companion & Note Analyzer',
  description:
    'Ask anything from your university lecture notes. Generate practice MCQs, summarize past papers, and study smarter with LoopAI.',
};

export default function AiChatPage() {
  return <AiChatClient />;
}

