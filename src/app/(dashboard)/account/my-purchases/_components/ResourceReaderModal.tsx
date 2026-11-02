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
        <div className="relative aspect-[4/3] w-full rounded-2xl bg-[#0F0D25] border border-purple-500/30 overflow-hidden flex flex-col items-center justify-center p-6 text-center text-white">
          <Image
            src={resource.thumbnailUrl}
            alt={resource.title}
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            className="object-cover opacity-20"
          />
          <div className="relative z-10 space-y-3 max-w-md">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-white">
              Full Document Unlocked
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              You own full lifetime access to this note material. You can read it online with clean typography or download the raw PDF to your device.
            </p>
            <div className="pt-2">
              <span className="text-xs font-mono text-purple-300 bg-purple-950/80 px-3 py-1.5 rounded-lg border border-purple-800">
                Verified Seller: {resource.sellerStoreName}
              </span>
            </div>
          </div>
        </div>

        {/* Action bar */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-slate-500">
            Format: High-Res Vector PDF
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="md"
              onClick={() => alert(`Starting download for ${resource.title}...`)}
              className="gap-2"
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

