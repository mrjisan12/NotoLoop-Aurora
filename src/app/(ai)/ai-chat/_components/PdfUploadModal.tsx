'use client';

import React, { useState } from 'react';
import { Upload, FileText, Sparkles, CheckCircle2 } from 'lucide-react';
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
    'NSU_CSE110_Midterm_Lecture_Review.pdf (2.4 MB)',
    'BRAC_CSE215_OOP_Inheritance_Lab.pdf (1.8 MB)',
    'CAIE_Physics_9702_Mechanics_Formulas.pdf (3.1 MB)',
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
      title="Upload Study PDF to NotoAITutor"
      description="NotoAITutor will read and vectorize your course notes to answer queries directly."
    >
      <div className="space-y-4">
        {/* Upload dropzone */}
        <div className="p-6 rounded-2xl border-2 border-dashed border-[#009CD4]/40 hover:border-[#8BD81B] bg-[#00172E] text-center space-y-2.5 transition-colors">
          <div className="w-12 h-12 rounded-2xl bg-[#003366] text-[#8BD81B] flex items-center justify-center mx-auto shadow-md">
            <Upload className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">
              Drag &amp; drop your lecture slides or notes
            </p>
            <p className="text-xs text-slate-400 mt-0.5">
              PDF, DOCX, or scanned course notes up to 25MB
            </p>
          </div>
        </div>

        {/* Quick select sample files */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#8BD81B]" />
            Or select a demo university document:
          </p>
          <div className="space-y-2">
            {sampleDocs.map((doc) => (
              <button
                key={doc}
                type="button"
                onClick={() => handleSimulatedUpload(doc)}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-[#002244] hover:bg-[#002B52] border border-[#003366] hover:border-[#009CD4] text-xs text-slate-200 transition-colors cursor-pointer text-left shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#003366] text-[#8BD81B] flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <span className="font-medium truncate">{doc}</span>
                </div>
                <span className="text-[10px] text-[#8BD81B] font-bold px-2 py-0.5 rounded-md bg-[#8BD81B]/15 border border-[#8BD81B]/30 shrink-0">
                  {isUploading && selectedFile === doc ? 'Vectorizing...' : 'Select'}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
