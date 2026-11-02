'use client';

import React, { useState } from 'react';
import { AiSidebar } from './AiSidebar';
import { ChatCanvas } from './ChatCanvas';
import { PdfUploadModal } from './PdfUploadModal';

export const AiChatClient: React.FC = () => {
  const [currentTab, setCurrentTab] = useState('chat');
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [attachedPdf, setAttachedPdf] = useState<string | null>(null);

  const handlePdfUploaded = (filename: string) => {
    setAttachedPdf(filename);
  };

  return (
    <div className="flex w-full h-full overflow-hidden">
      {/* Dark Sidebar */}
      <AiSidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onOpenPdfModal={() => setIsPdfModalOpen(true)}
      />

      {/* Main Chat Canvas */}
      <ChatCanvas
        attachedPdf={attachedPdf}
        onClearPdf={() => setAttachedPdf(null)}
        onOpenPdfModal={() => setIsPdfModalOpen(true)}
      />

      {/* PDF Upload Modal */}
      <PdfUploadModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        onUploadSuccess={handlePdfUploaded}
      />
    </div>
  );
};

