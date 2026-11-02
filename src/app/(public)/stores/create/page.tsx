import React from 'react';
import { Metadata } from 'next';
import { CreateStoreForm } from './_components/CreateStoreForm';

export const metadata: Metadata = {
  title: 'Open Your Student Store | NotoLoop',
  description:
    'Turn your handwritten notes and study guides into reliable earnings with NotoLoop Bangladesh.',
};

export default function CreateStorePage() {
  return (
    <div className="w-full bg-[#F8FAFC] dark:bg-[#0A081D] py-12 sm:py-16 px-4">
      <CreateStoreForm />
    </div>
  );
}

