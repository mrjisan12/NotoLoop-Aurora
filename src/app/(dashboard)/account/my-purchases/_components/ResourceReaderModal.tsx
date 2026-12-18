'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Download, FileText, CheckCircle2, ExternalLink } from 'lucide-react';
import { PurchasedLibraryItemRead } from '@/types/api';
import { resolveMediaUrl } from '@/lib/apiConfig';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

interface ResourceReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  resource: PurchasedLibraryItemRead | null;
}

export const ResourceReaderModal: React.FC<ResourceReaderModalProps> = ({
  isOpen,
  onClose,
  resource,
}) => {
  if (!resource) return null;

  const thumbnailSrc = resolveMediaUrl(resource.thumbnail_url);
  const downloadHref = resolveMediaUrl(resource.download_url);
  const formattedDate = new Date(resource.purchased_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const handleDownload = () => {
    if (!downloadHref) return;
    window.open(downloadHref, '_blank', 'noopener,noreferrer');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={resource.title}
      description={`Purchased on ${formattedDate} • ${resource.doc_type}${resource.page_count ? ` • ${resource.page_count} Pages` : ''}`}
      maxWidth="2xl"
    >
      <div className="space-y-4">
        <div className="relative aspect-[4/3] w-full rounded-2xl bg-gradient-to-br from-[#0B1B3D] to-[#0284C7] border border-slate-200 overflow-hidden flex flex-col items-center justify-center p-6 text-center text-white shadow-inner">
          {thumbnailSrc ? (
            <Image
              src={thumbnailSrc}
              alt={resource.title}
              fill
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover opacity-15"
              unoptimized
            />
          ) : null}
          <div className="relative z-10 space-y-3 max-w-md">
            <div className="w-12 h-12 rounded-2xl bg-[#84CC16]/20 text-[#8BD81B] border border-[#84CC16]/40 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold tracking-tight text-white">
              Full Document Unlocked
            </h3>
            <p className="text-xs text-slate-200 leading-relaxed">
              You have lifetime access to this study material. Download the verified master PDF to read or print anytime.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-mono text-white bg-white/10 px-3 py-1.5 rounded-lg border border-white/20">
                Seller: {resource.seller_name}
              </span>
              {resource.course_code ? (
                <span className="text-xs font-mono text-[#8BD81B] bg-white/10 px-3 py-1.5 rounded-lg border border-white/20">
                  {resource.course_code}
                </span>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <Link
            href={`/resources/${resource.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003366] hover:underline"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>View Resource Details</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button
              variant="primary"
              size="md"
              onClick={handleDownload}
              disabled={!downloadHref}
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

