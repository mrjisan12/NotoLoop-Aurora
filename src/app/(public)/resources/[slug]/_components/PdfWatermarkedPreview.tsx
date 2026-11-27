'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  FileText,
} from 'lucide-react';
import { ResourceItem } from '@/types';

interface PdfWatermarkedPreviewProps {
  resource: ResourceItem;
}

export const PdfWatermarkedPreview: React.FC<PdfWatermarkedPreviewProps> = ({
  resource,
}) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(100);

  const pages = resource.previewPages.length > 0 ? resource.previewPages : [resource.thumbnailUrl];

  return (
    <div className="flex flex-col gap-4">
      {/* Document Viewport Card */}
      <div className="relative w-full rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden flex flex-col">
        {/* Top Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 sm:py-3 bg-[#002244] border-b border-white/10 text-slate-200 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="w-4 h-4 text-[#8BD81B] shrink-0" />
            <span className="font-bold text-white truncate">Document Preview</span>
            <span className="hidden xs:inline-block px-2 py-0.5 rounded bg-[#001A33] text-[#8BD81B] border border-[#84CC16]/40 text-[10px] font-bold shrink-0">
              Sample Pages
            </span>
          </div>

          {/* Zoom & Page Info */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="flex items-center gap-1 bg-black/40 px-2 py-1 rounded-lg border border-white/5">
              <button
                onClick={() => setZoomLevel((z) => Math.max(80, z - 10))}
                className="hover:text-white p-0.5"
                title="Zoom Out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] font-mono px-1">{zoomLevel}%</span>
              <button
                onClick={() => setZoomLevel((z) => Math.min(140, z + 10))}
                className="hover:text-white p-0.5"
                title="Zoom In"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            <span className="text-slate-400 font-medium">
              Page {currentPage + 1} of {pages.length}
            </span>
          </div>
        </div>

        {/* The Document Page with Diagonal "Preview" Watermark */}
        <div className="relative aspect-[3/4] sm:aspect-[4/5] w-full bg-[#f4f4f7] flex items-center justify-center overflow-hidden p-3 sm:p-6 md:p-10 select-none">
          {/* Paper Sheet Shadow Effect */}
          <div
            className="relative w-full h-full max-w-lg bg-white rounded-lg shadow-2xl border border-slate-300/80 overflow-hidden transition-transform duration-200"
            style={{ transform: `scale(${zoomLevel / 100})` }}
          >
            {/* Background page image */}
            <Image
              src={pages[currentPage]}
              alt={`Page ${currentPage + 1} preview`}
              fill
              sizes="(max-width: 768px) 100vw, 600px"
              className="object-cover"
            />

            {/* Overlaid mock lecture notes content look */}
            <div className="absolute inset-0 bg-white/70 backdrop-blur-[0.5px] p-4 sm:p-6 text-slate-800 flex flex-col justify-between font-serif overflow-hidden">
              <div>
                <div className="border-b-2 border-slate-800 pb-2 mb-3 sm:mb-4">
                  <h2 className="text-base sm:text-xl font-bold tracking-tight text-slate-900 font-sans leading-snug">
                    {resource.courseCode}: {resource.title}
                  </h2>
                  <p className="text-[11px] sm:text-xs text-slate-600 font-sans">
                    {resource.university} • Semester Lecture Study Companion
                  </p>
                </div>

                <div className="space-y-2.5 sm:space-y-3 text-[11px] sm:text-xs leading-relaxed text-slate-700">
                  <p className="font-semibold text-slate-900 font-sans">
                    Chapter {currentPage + 1}: Foundational Concepts & Syntactic Breakdown
                  </p>
                  <p>
                    1. Introduction to algorithmic flow and state transitions. In modern computational environments, execution flows strictly sequentially unless branched by evaluation predicates.
                  </p>
                  <p className="hidden xs:block">
                    2. Memory layout: Allocation of stack frames versus garbage-collected heap allocations. All local primitives inhabit execution stack frames...
                  </p>
                  <div className="p-2.5 sm:p-3 bg-slate-100 rounded border border-slate-300 font-mono text-[9px] sm:text-[10px] overflow-x-auto">
                    // Exam Note: High probability final problem<br />
                    public void traceMemory(int[] arr) &#123;<br />
                    &nbsp;&nbsp;for (int i = 0; i &lt; arr.length; i++) &#123;<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;System.out.println(&quot;Index: &quot; + i);<br />
                    &nbsp;&nbsp;&#125;<br />
                    &#125;
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-slate-400 border-t border-slate-200 pt-2 flex justify-between font-sans">
                <span>NotoLoop Verified Student Material</span>
                <span>Page {currentPage + 1} of {resource.pageCount}</span>
              </div>
            </div>

            {/* BIG DIAGONAL WATERMARK */}
            <div className="watermark-overlay">
              <div className="watermark-text select-none">
                Preview
              </div>
            </div>
          </div>

          {/* Left / Right Nav Arrows */}
          <button
            onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
            disabled={currentPage === 0}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-black/80 flex items-center justify-center transition-all disabled:opacity-30 disabled:pointer-events-none shadow-lg"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setCurrentPage((p) => Math.min(pages.length - 1, p + 1))}
            disabled={currentPage === pages.length - 1}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-black/80 flex items-center justify-center transition-all disabled:opacity-30 disabled:pointer-events-none shadow-lg"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Protection Banner Footer */}
        <div className="px-4 py-2.5 bg-[#001A33] border-t border-white/10 flex items-center justify-between text-[11px] text-slate-300">
          <div className="flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            <span>Watermarked sample. Purchase to unlock high-resolution PDF with printable notes.</span>
          </div>
        </div>
      </div>

      {/* Bottom Thumbnail Strip */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2">
        {pages.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentPage(idx)}
            className={`relative w-16 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${currentPage === idx
                ? 'border-[#84CC16] ring-2 ring-[#84CC16]/40 scale-105'
                : 'border-slate-200 hover:border-slate-300 opacity-70 hover:opacity-100'
              }`}
          >
            <Image
              src={img}
              alt={`Page ${idx + 1}`}
              fill
              sizes="64px"
              className="object-cover"
            />
            <span className="absolute bottom-1 right-1 px-1 py-0.2 rounded bg-black/70 text-[9px] font-bold text-white">
              p.{idx + 1}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

