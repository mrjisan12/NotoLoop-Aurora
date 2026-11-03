'use client';

import React from 'react';
import Image from 'next/image';
import { X, Download, FileText, CheckCircle2 } from 'lucide-react';
import { UserPurchasedResource } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

interface ResourceReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  resource: UserPurchasedResource | null;
}

export const ResourceReaderModal: React.FC<ResourceReaderModalProps> = ({
  isOpen,
  onClose,
  resource,
}) => {
  if (!resource) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={resource.title}
      description={`Purchased on ${resource.purchaseDate} • ${resource.university} • ${resource.pageCount} Pages`}
      maxWidth="2xl"
    >
      <div className="space-y-4">
        {/* Full Unlocked Reader Simulation */}
        <div className="relative aspect-[4/3] w-full rounded-2xl bg-gradient-to-br from-[#0B1B3D] to-[#0284C7] border border-slate-200 overflow-hidden flex flex-col items-center justify-center p-6 text-center text-white shadow-inner">
          <Image
            src={resource.thumbnailUrl}
            alt={resource.title}
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            className="object-cover opacity-15"
          />
          <div className="relative z-10 space-y-3 max-w-md">
            <div className="w-12 h-12 rounded-2xl bg-[#84CC16]/20 text-[#8BD81B] border border-[#84CC16]/40 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-white">
              Full Document Unlocked
            </h3>
            <p className="text-xs text-slate-200 leading-relaxed">
              You own full lifetime access to this note material. You can read it online with clean typography or download the raw PDF to your device.
            </p>
            <div className="pt-2">
              <span className="text-xs font-mono text-white bg-white/10 px-3 py-1.5 rounded-lg border border-white/20">
                Verified Seller: {resource.sellerStoreName}
              </span>
            </div>
          </div>
        </div>

        {/* Action bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <span className="text-xs text-slate-500">
            Format: High-Res Vector PDF
          </span>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button
              variant="primary"
              size="md"
              onClick={() => alert(`Starting download for ${resource.title}...`)}
              className="gap-2 w-full sm:w-auto justify-center"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF File</span>
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

