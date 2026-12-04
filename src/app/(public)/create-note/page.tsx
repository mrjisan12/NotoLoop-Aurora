import React from 'react';
import { Metadata } from 'next';
import { CreateNoteWorkspace } from './_components/CreateNoteWorkspace';

export const metadata: Metadata = {
  title: 'Create Study Notes | NotoLoop',
  description:
    'Write, format, and export clean lecture notes as PDF with the NotoLoop Google Docs-style workspace.',
};

export default function CreateNotePage() {
  return <CreateNoteWorkspace />;
}
