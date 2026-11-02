'use client';

import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2 } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

interface PdfUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (filename: string) => void;
}

export const PdfUploadModal: React.FC<PdfUploadModalProps> = ({
  isOpen,
  onClose,
  onUploadSuccess,
}) => {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const sampleDocs = [
    'CSE110_Midterm_Lecture_Review.pdf (2.4 MB)',
    'BRAC_CSE215_OOP_Inheritance.pdf (1.8 MB)',
    'CAIE_Physics_9702_Mechanics.pdf (3.1 MB)',
  ];

  const handleSimulatedUpload = (filename: string) => {
    setSelectedFile(filename);
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      onUploadSuccess(filename);
      onClose();
    }, 1000);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Upload Study PDF to LoopAI"
      description="LoopAI will read and vectorize your course notes to answer queries directly."
    >
      <div className="space-y-4">
        {/* Upload dropzone */}
        <div className="p-6 rounded-2xl border-2 border-dashed border-purple-500/40 bg-[#0D0B21]/50 text-center space-y-2">
          <Upload className="w-8 h-8 text-purple-400 mx-auto" />
          <p className="text-sm font-semibold text-white">
            Drag &amp; drop your lecture slides or notes
          </p>
          <p className="text-xs text-slate-400">PDF, DOCX up to 25MB</p>
        </div>

        {/* Quick select sample files */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Or select a demo document:
          </p>
          <div className="space-y-1.5">
            {sampleDocs.map((doc) => (
              <button
                key={doc}
                type="button"
                onClick={() => handleSimulatedUpload(doc)}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#181538] hover:bg-[#221c4e] border border-purple-500/20 text-xs text-slate-200 transition-colors cursor-pointer text-left"
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-purple-400" />
                  <span>{doc}</span>
                </div>
                <span className="text-[10px] text-purple-300 font-bold">
                  {isUploading && selectedFile === doc ? 'Indexing...' : 'Select'}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};

