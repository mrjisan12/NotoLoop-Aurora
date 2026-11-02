import React from 'react';
import { Metadata } from 'next';
import { AiChatClient } from '../ai-chat/_components/AiChatClient';

export const metadata: Metadata = {
  title: 'NotoAITutor | 24/7 AI Study Companion & Note Analyzer',
  description:
    'Ask anything from your university lecture notes. Generate practice MCQs, summarize past papers, and study smarter with NotoAITutor.',
};

export default function NotoAiTutorPage() {
  return <AiChatClient />;
}

