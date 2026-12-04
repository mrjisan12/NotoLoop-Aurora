'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Undo2,
  Redo2,
  Minus,
  RemoveFormatting,
  FileDown,
  FileText,
  Sparkles,
  Trash2,
  Highlighter,
  Type,
  BookOpen,
  Quote,
  CheckCircle2,
  AlertCircle,
  Copy,
  Printer,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const FONT_FAMILIES = [
  { label: 'Sans (Inter / Arial)', value: 'Arial, Helvetica, sans-serif' },
  { label: 'Serif (Georgia)', value: 'Georgia, Times New Roman, serif' },
  { label: 'Monospace (Code)', value: 'Courier New, Courier, monospace' },
];

const FONT_SIZES = [
  { label: '12px · Small', px: 12 },
  { label: '14px · Normal', px: 14 },
  { label: '16px · Medium', px: 16 },
  { label: '18px · Large', px: 18 },
  { label: '22px · Subheading', px: 22 },
  { label: '28px · Title', px: 28 },
];

const TEXT_COLORS = [
  { label: 'Ink Black', hex: '#0F172A' },
  { label: 'NotoLoop Navy', hex: '#003366' },
  { label: 'Crimson Red', hex: '#DC2626' },
  { label: 'Emerald Green', hex: '#059669' },
  { label: 'Ocean Blue', hex: '#0284C7' },
];

const HIGHLIGHT_COLORS = [
  { label: 'No Highlight', hex: 'transparent' },
  { label: 'Yellow Marker', hex: '#FEF08A' },
  { label: 'Lime Marker', hex: '#D9F99D' },
  { label: 'Sky Marker', hex: '#BAE6FD' },
];

const SAMPLE_HTML = `
<h2>1. Core Concept Overview</h2>
<p>Summarize the key definitions, formulas, and intuition from today&apos;s lecture so classmates can revise quickly before midterms.</p>
<ul>
  <li><strong>Key Principle:</strong> Always state the time and space complexity alongside an example trace.</li>
  <li><strong>Exam Tip:</strong> Highlight edge cases (empty input, single node, cyclic references).</li>
</ul>
<blockquote>Quick Formula Reminder: T(n) = aT(n/b) + f(n) — check all three cases of the Master Theorem before writing the final bound.</blockquote>
<h3>2. Step-by-Step Worked Example</h3>
<p>Write your step-by-step trace or derivation here. Use <strong>Bold</strong>, <em>Italic</em>, font sizing, colors, and highlights to organize sections clearly.</p>
`.trim();

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeFileName(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/[\\/:*?"<>|]+/g, '')
    .replace(/\s+/g, '_');
  return cleaned || 'NotoLoop_Study_Note';
}

function buildExportDocumentHtml(params: {
  topicTitle: string;
  courseName: string;
  bodyHtml: string;
  authorName?: string;
}): string {
  const safeTitle = escapeHtml(params.topicTitle.trim() || 'Untitled Study Note');
  const safeCourse = escapeHtml(params.courseName.trim() || 'General Course Notes');
  const safeAuthor = escapeHtml(params.authorName?.trim() || 'NotoLoop Student');
  const exportDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${safeTitle}</title>
  <style>
    @page {
      size: A4;
      margin: 18mm 16mm 18mm 16mm;
    }
    * {
      box-sizing: border-box;
    }
    body {
      font-family: Arial, Helvetica, sans-serif;
      color: #0F172A;
      background: #FFFFFF;
      margin: 0;
      padding: 0;
      line-height: 1.65;
      font-size: 14px;
    }
    .doc-header {
      border-bottom: 2px solid #003366;
      padding-bottom: 14px;
      margin-bottom: 20px;
    }
    .brand-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      font-size: 11px;
      color: #475569;
    }
    .course-pill {
      display: inline-block;
      background: #E0F2FE;
      color: #003366;
      border: 1px solid #BAE6FD;
      padding: 3px 10px;
      border-radius: 999px;
      font-weight: 700;
      font-size: 11px;
      letter-spacing: 0.02em;
    }
    h1.doc-title {
      margin: 6px 0 4px 0;
      font-size: 24px;
      font-weight: 800;
      color: #0B1B3D;
      line-height: 1.25;
    }
    .meta-line {
      font-size: 11px;
      color: #64748B;
      margin: 0;
    }
    .doc-body h1 { font-size: 22px; font-weight: 800; color: #0B1B3D; margin: 18px 0 8px; }
    .doc-body h2 { font-size: 18px; font-weight: 700; color: #003366; margin: 16px 0 6px; }
    .doc-body h3 { font-size: 15px; font-weight: 700; color: #1E293B; margin: 14px 0 6px; }
    .doc-body p { margin: 0 0 10px; }
    .doc-body ul { margin: 6px 0 12px 22px; padding: 0; list-style-type: disc; }
    .doc-body ol { margin: 6px 0 12px 22px; padding: 0; list-style-type: decimal; }
    .doc-body li { margin-bottom: 4px; }
    .doc-body blockquote {
      margin: 12px 0;
      padding: 10px 14px;
      border-left: 4px solid #84CC16;
      background: #F8FAFC;
      color: #1E293B;
      border-radius: 4px;
    }
    .doc-body hr {
      border: none;
      border-top: 1px solid #CBD5E1;
      margin: 16px 0;
    }
    .doc-body table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0;
    }
    .doc-body td, .doc-body th {
      border: 1px solid #CBD5E1;
      padding: 6px 10px;
      text-align: left;
    }
    .doc-footer {
      margin-top: 28px;
      padding-top: 10px;
      border-top: 1px solid #E2E8F0;
      font-size: 10px;
      color: #64748B;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <div class="doc-header">
    <div class="brand-row">
      <span class="course-pill">${safeCourse}</span>
      <span>NotoLoop Note Workspace</span>
    </div>
    <h1 class="doc-title">${safeTitle}</h1>
    <p class="meta-line">Prepared by ${safeAuthor} &bull; ${exportDate}</p>
  </div>
  <div class="doc-body">
    ${params.bodyHtml}
  </div>
  <div class="doc-footer">
    <span>Created with NotoLoop Note Studio</span>
    <span>Empowering Students &bull; notoloop.com</span>
  </div>
</body>
</html>`;
}

export const CreateNoteWorkspace: React.FC = () => {
  const { user } = useAuth();
  const editorRef = useRef<HTMLDivElement>(null);

  const [topicTitle, setTopicTitle] = useState('');
  const [courseName, setCourseName] = useState('');
  const [fontSizePx, setFontSizePx] = useState<number>(14);
  const [fontFamily, setFontFamily] = useState<string>(FONT_FAMILIES[0].value);
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [notice, setNotice] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [activeMarks, setActiveMarks] = useState({
    bold: false,
    italic: false,
    underline: false,
    strikeThrough: false,
    unorderedList: false,
    orderedList: false,
  });

  const updateCountsAndStates = useCallback(() => {
    const el = editorRef.current;
    if (!el) return;

    const rawText = (el.innerText || '').replace(/\u00a0/g, ' ').trim();
    const words = rawText ? rawText.split(/\s+/).filter(Boolean).length : 0;
    setWordCount(words);
    setCharCount(rawText.length);

    try {
      setActiveMarks({
        bold: document.queryCommandState('bold'),
        italic: document.queryCommandState('italic'),
        underline: document.queryCommandState('underline'),
        strikeThrough: document.queryCommandState('strikeThrough'),
        unorderedList: document.queryCommandState('insertUnorderedList'),
        orderedList: document.queryCommandState('insertOrderedList'),
      });
    } catch {
      // Ignore if selection is outside editor
    }
  }, []);

  useEffect(() => {
    const onSelectionChange = () => {
      const sel = window.getSelection();
      if (!sel || !editorRef.current) return;
      if (sel.anchorNode && editorRef.current.contains(sel.anchorNode)) {
        updateCountsAndStates();
      }
    };
    document.addEventListener('selectionchange', onSelectionChange);
    return () => document.removeEventListener('selectionchange', onSelectionChange);
  }, [updateCountsAndStates]);

  const showNotice = (type: 'success' | 'error', text: string) => {
    setNotice({ type, text });
    setTimeout(() => {
      setNotice((prev) => (prev?.text === text ? null : prev));
    }, 5000);
  };

  const runExec = (command: string, value?: string) => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    document.execCommand(command, false, value);
    updateCountsAndStates();
  };

  const applyFontSizePx = (px: number) => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    setFontSizePx(px);

    // execCommand fontSize with sentinel "7", then swap <font size="7"> for exact px span
    document.execCommand('fontSize', false, '7');
    const fontTags = el.querySelectorAll('font[size="7"]');
    fontTags.forEach((fontTag) => {
      const span = document.createElement('span');
      span.style.fontSize = `${px}px`;
      span.innerHTML = fontTag.innerHTML;
      fontTag.parentNode?.replaceChild(span, fontTag);
    });
    updateCountsAndStates();
  };

  const applyFontFamily = (family: string) => {
    setFontFamily(family);
    runExec('fontName', family);
  };

  const insertFormulaCallout = () => {
    const html =
      '<blockquote style="border-left:4px solid #84CC16;background:#F8FAFC;padding:10px 14px;margin:10px 0;"><strong>Key Formula / Note:</strong> Type your equation or key takeaway here...</blockquote><p><br></p>';
    runExec('insertHTML', html);
  };

  const handleLoadSample = () => {
    if (!topicTitle.trim()) {
      setTopicTitle('Algorithm Complexity & Asymptotic Notations');
    }
    if (!courseName.trim()) {
      setCourseName('CSE220 - Data Structures & Algorithms');
    }
    if (editorRef.current) {
      editorRef.current.innerHTML = SAMPLE_HTML;
      updateCountsAndStates();
    }
    showNotice('success', 'Sample study note template loaded. Edit freely or export as PDF!');
  };

  const handleClearWorkspace = () => {
    setTopicTitle('');
    setCourseName('');
    if (editorRef.current) {
      editorRef.current.innerHTML = '';
      updateCountsAndStates();
    }
    showNotice('success', 'Workspace cleared.');
  };

  const handleCopyPlainText = async () => {
    const bodyText = editorRef.current?.innerText?.trim() || '';
    const fullText = [
      courseName.trim() ? `Course: ${courseName.trim()}` : '',
      topicTitle.trim() ? `Topic: ${topicTitle.trim()}` : '',
      bodyText,
    ]
      .filter(Boolean)
      .join('\n\n');

    if (!fullText) {
      showNotice('error', 'Write some content before copying.');
      return;
    }

    try {
      await navigator.clipboard.writeText(fullText);
      showNotice('success', 'Note text copied to clipboard!');
    } catch {
      showNotice('error', 'Clipboard copy was blocked by your browser.');
    }
  };

  const getValidatedBodyHtml = (): string | null => {
    const el = editorRef.current;
    const text = el?.innerText?.trim() || '';
    if (!topicTitle.trim() && !text) {
      showNotice(
        'error',
        'Please enter a Topic Title or write note content before exporting.'
      );
      return null;
    }
    return el?.innerHTML?.trim() || '<p></p>';
  };

  const handleDownloadPdf = () => {
    const bodyHtml = getValidatedBodyHtml();
    if (!bodyHtml) return;

    const printableHtml = buildExportDocumentHtml({
      topicTitle,
      courseName,
      bodyHtml,
      authorName: user?.name,
    });

    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.setAttribute('aria-hidden', 'true');
    document.body.appendChild(iframe);

    const frameDoc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!frameDoc || !iframe.contentWindow) {
      document.body.removeChild(iframe);
      showNotice('error', 'Unable to open print preview in this browser.');
      return;
    }

    const previousTitle = document.title;
    document.title = sanitizeFileName(topicTitle);

    frameDoc.open();
    frameDoc.write(printableHtml);
    frameDoc.close();

    showNotice(
      'success',
      `PDF print dialog opened — choose "Save as PDF" to save ${sanitizeFileName(topicTitle)}.pdf`
    );

    setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => {
        document.title = previousTitle;
        if (iframe.parentNode) {
          document.body.removeChild(iframe);
        }
      }, 1000);
    }, 250);
  };

  const handleDownloadWord = () => {
    const bodyHtml = getValidatedBodyHtml();
    if (!bodyHtml) return;

    const docHtml = buildExportDocumentHtml({
      topicTitle,
      courseName,
      bodyHtml,
      authorName: user?.name,
    });

    const blob = new Blob(['\ufeff', docHtml], {
      type: 'application/msword;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${sanitizeFileName(topicTitle)}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showNotice('success', `Downloaded ${sanitizeFileName(topicTitle)}.doc`);
  };

  const toolbarBtnClass = (active: boolean = false) =>
    `p-1.5 sm:p-2 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center justify-center ${
      active
        ? 'bg-[#003366] text-white shadow-2xs'
        : 'text-slate-700 hover:bg-slate-200/80 hover:text-[#003366]'
    }`;

  return (
    <div className="min-h-screen bg-[#F1F5F9] pb-16">
      {/* Sticky Top Document Control Bar */}
      <div className="sticky top-16 sm:top-20 z-30 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-3 space-y-2.5">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-3 min-w-0">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#003366] px-2.5 py-1.5 rounded-lg hover:bg-slate-100 transition-colors shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Home</span>
              </Link>

              <div className="h-5 w-px bg-slate-200 hidden sm:block" />

              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-[#003366] text-[#8BD81B] flex items-center justify-center shrink-0 shadow-xs">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h1 className="text-sm sm:text-base font-black text-[#0B1B3D] truncate">
                      Create Study Notes
                    </h1>
                    <span className="hidden md:inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-[#003366] border border-sky-200">
                      Workspace
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 hidden sm:block">
                    Format lecture notes with headings, fonts, colors &amp; download directly as PDF
                  </p>
                </div>
              </div>
            </div>

            {/* Right Export & Utility Actions */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleLoadSample}
                className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Insert a structured sample note template"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#84CC16]" />
                <span className="hidden sm:inline">Sample Note</span>
              </button>

              <button
                type="button"
                onClick={handleCopyPlainText}
                className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Copy plain text"
              >
                <Copy className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden md:inline">Copy</span>
              </button>

              <button
                type="button"
                onClick={handleClearWorkspace}
                className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 text-xs font-bold text-slate-600 hover:text-rose-700 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Clear workspace"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Clear</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadWord}
                className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#003366] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Download editable Word document (.doc)"
              >
                <FileDown className="w-3.5 h-3.5 text-[#009CD4]" />
                <span>.DOC</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPdf}
                className="px-3.5 sm:px-4 py-1.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white border-2 border-[#8BD81B] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm transition-all active:scale-95 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-[#8BD81B]" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>

          {/* Google Docs Style Formatting Toolbar */}
          <div
            role="toolbar"
            aria-label="Note formatting toolbar"
            className="flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-slate-100/90 border border-slate-200"
          >
            {/* Undo / Redo */}
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                runExec('undo');
              }}
              className={toolbarBtnClass()}
              title="Undo"
              aria-label="Undo"
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                runExec('redo');
              }}
              className={toolbarBtnClass()}
              title="Redo"
              aria-label="Redo"
            >
              <Redo2 className="w-3.5 h-3.5" />
            </button>

            <div className="h-5 w-px bg-slate-300 mx-0.5" />

            {/* Block Heading Selector */}
            <select
              aria-label="Text style"
              defaultValue="P"
              onChange={(e) => {
                runExec('formatBlock', `<${e.target.value}>`);
              }}
              className="px-2 py-1 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#84CC16] cursor-pointer"
            >
              <option value="P">Normal Text</option>
              <option value="H1">Heading 1</option>
              <option value="H2">Heading 2</option>
              <option value="H3">Heading 3</option>
              <option value="BLOCKQUOTE">Quote Block</option>
            </select>

            {/* Font Family */}
            <select
              aria-label="Font family"
              value={fontFamily}
              onChange={(e) => applyFontFamily(e.target.value)}
              className="hidden sm:block px-2 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#84CC16] cursor-pointer"
            >
              {FONT_FAMILIES.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>

            {/* Font Size + Step Buttons */}
            <div className="flex items-center gap-0.5">
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  applyFontSizePx(Math.max(10, fontSizePx - 2));
                }}
                className={toolbarBtnClass()}
                title="Decrease font size"
                aria-label="Decrease font size"
              >
                <span className="text-[11px] font-black">A-</span>
              </button>
              <select
                aria-label="Font size"
                value={fontSizePx}
                onChange={(e) => applyFontSizePx(Number(e.target.value))}
                className="px-1.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#84CC16] cursor-pointer"
              >
                {FONT_SIZES.map((s) => (
                  <option key={s.px} value={s.px}>
                    {s.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  applyFontSizePx(Math.min(36, fontSizePx + 2));
                }}
                className={toolbarBtnClass()}
                title="Increase font size"
                aria-label="Increase font size"
              >
                <span className="text-[11px] font-black">A+</span>
              </button>
            </div>

            <div className="h-5 w-px bg-slate-300 mx-0.5" />

            {/* Bold / Italic / Underline / Strikethrough */}
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                runExec('bold');
              }}
              className={toolbarBtnClass(activeMarks.bold)}
              title="Bold (Ctrl+B)"
              aria-label="Bold"
            >
              <Bold className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                runExec('italic');
              }}
              className={toolbarBtnClass(activeMarks.italic)}
              title="Italic (Ctrl+I)"
              aria-label="Italic"
            >
              <Italic className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                runExec('underline');
              }}
              className={toolbarBtnClass(activeMarks.underline)}
              title="Underline (Ctrl+U)"
              aria-label="Underline"
            >
              <Underline className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                runExec('strikeThrough');
              }}
              className={toolbarBtnClass(activeMarks.strikeThrough)}
              title="Strikethrough"
              aria-label="Strikethrough"
            >
              <Strikethrough className="w-3.5 h-3.5" />
            </button>

            <div className="h-5 w-px bg-slate-300 mx-0.5" />

            {/* Text Color Swatches */}
            <div className="flex items-center gap-1 px-1" title="Text color">
              <Type className="w-3.5 h-3.5 text-slate-500 mr-0.5" />
              {TEXT_COLORS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    runExec('foreColor', c.hex);
                  }}
                  title={c.label}
                  aria-label={`Text color ${c.label}`}
                  className="w-4 h-4 rounded-full border border-slate-300 hover:scale-110 transition-transform cursor-pointer"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>

            {/* Highlight Color Swatches */}
            <div className="flex items-center gap-1 px-1" title="Highlight color">
              <Highlighter className="w-3.5 h-3.5 text-slate-500 mr-0.5" />
              {HIGHLIGHT_COLORS.map((h) => (
                <button
                  key={h.label}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    runExec('hiliteColor', h.hex);
                  }}
                  title={h.label}
                  aria-label={h.label}
                  className="w-4 h-4 rounded border border-slate-300 hover:scale-110 transition-transform cursor-pointer flex items-center justify-center text-[9px] font-bold text-slate-500"
                  style={{ backgroundColor: h.hex === 'transparent' ? '#FFFFFF' : h.hex }}
                >
                  {h.hex === 'transparent' ? '×' : ''}
                </button>
              ))}
            </div>

            <div className="h-5 w-px bg-slate-300 mx-0.5" />

            {/* Alignment */}
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                runExec('justifyLeft');
              }}
              className={toolbarBtnClass()}
              title="Align Left"
              aria-label="Align Left"
            >
              <AlignLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                runExec('justifyCenter');
              }}
              className={toolbarBtnClass()}
              title="Align Center"
              aria-label="Align Center"
            >
              <AlignCenter className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                runExec('justifyRight');
              }}
              className={toolbarBtnClass()}
              title="Align Right"
              aria-label="Align Right"
            >
              <AlignRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                runExec('justifyFull');
              }}
              className={toolbarBtnClass()}
              title="Justify"
              aria-label="Justify"
            >
              <AlignJustify className="w-3.5 h-3.5" />
            </button>

            <div className="h-5 w-px bg-slate-300 mx-0.5" />

            {/* Lists, Callout, Divider & Clear Formatting */}
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                runExec('insertUnorderedList');
              }}
              className={toolbarBtnClass(activeMarks.unorderedList)}
              title="Bullet List"
              aria-label="Bullet List"
            >
              <List className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                runExec('insertOrderedList');
              }}
              className={toolbarBtnClass(activeMarks.orderedList)}
              title="Numbered List"
              aria-label="Numbered List"
            >
              <ListOrdered className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                insertFormulaCallout();
              }}
              className={toolbarBtnClass()}
              title="Insert Formula / Key Callout Box"
              aria-label="Insert Callout Box"
            >
              <Quote className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                runExec('insertHorizontalRule');
              }}
              className={toolbarBtnClass()}
              title="Insert Section Divider"
              aria-label="Insert Divider"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                runExec('removeFormat');
              }}
              className={toolbarBtnClass()}
              title="Clear Formatting"
              aria-label="Clear Formatting"
            >
              <RemoveFormatting className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Feedback Notice Banner */}
      {notice && (
        <div className="max-w-[840px] mx-auto px-4 pt-4">
          <div
            className={`p-3 rounded-xl border text-xs font-bold flex items-center gap-2 shadow-xs animate-in fade-in duration-150 ${
              notice.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            {notice.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{notice.text}</span>
          </div>
        </div>
      )}

      {/* Centered Paper Document Canvas (Google Docs Workspace Style) */}
      <div className="max-w-[840px] mx-auto px-3 sm:px-4 pt-6 space-y-4">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
          {/* Document Header Fields: Course Name & Topic Title */}
          <div className="p-6 sm:p-10 pb-6 border-b border-slate-200 bg-gradient-to-b from-slate-50/70 to-white space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
              <div className="sm:col-span-5 space-y-1.5">
                <label
                  htmlFor="note-course-name"
                  className="text-[11px] font-black uppercase tracking-wider text-[#003366] flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#84CC16]" />
                  <span>Course Name *</span>
                </label>
                <input
                  id="note-course-name"
                  type="text"
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  placeholder="e.g. CSE110 - Programming Language I"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-bold text-[#003366] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
                />
              </div>

              <div className="sm:col-span-7 space-y-1.5">
                <label
                  htmlFor="note-topic-title"
                  className="text-[11px] font-black uppercase tracking-wider text-[#003366]"
                >
                  Topic Title *
                </label>
                <input
                  id="note-topic-title"
                  type="text"
                  value={topicTitle}
                  onChange={(e) => setTopicTitle(e.target.value)}
                  placeholder="e.g. Recursion, Tracing & Midterm Review Notes"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm sm:text-base font-black text-[#0B1B3D] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
                />
              </div>
            </div>
          </div>

          {/* Rich Text Writing Area (Description / Note Body) */}
          <div className="p-6 sm:p-10 pt-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Description &amp; Note Workspace
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                {wordCount} words • {charCount} chars
              </span>
            </div>

            <div className="relative">
              {wordCount === 0 && (
                <p className="pointer-events-none select-none text-slate-400 text-sm absolute top-0 left-0 right-0">
                  Start typing your course notes here... Use the toolbar above to format Headings, Bold, Italic, Font Size, Colors, Highlights, and Lists — or click &ldquo;Sample Note&rdquo; to preview a template.
                </p>
              )}

              <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onInput={updateCountsAndStates}
                onKeyUp={updateCountsAndStates}
                onMouseUp={updateCountsAndStates}
                style={{ fontFamily, fontSize: '14px' }}
                className="min-h-[540px] outline-none text-slate-900 leading-relaxed prose-note [&_h1]:text-2xl [&_h1]:font-black [&_h1]:text-[#0B1B3D] [&_h1]:my-3 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:text-[#003366] [&_h2]:my-2.5 [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-slate-800 [&_h3]:my-2 [&_p]:mb-2.5 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-3 [&_blockquote]:border-l-4 [&_blockquote]:border-[#84CC16] [&_blockquote]:bg-slate-50 [&_blockquote]:px-4 [&_blockquote]:py-2.5 [&_blockquote]:my-3 [&_blockquote]:rounded-r-lg [&_hr]:my-4 [&_hr]:border-slate-200"
                aria-label="Course note rich text editor"
              />
            </div>
          </div>
        </div>

        {/* Bottom Helper Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-2 text-xs text-slate-500">
          <span>
            Ready to upload your exported PDF? Visit{' '}
            <Link
              href="/account/my-resources?action=upload"
              className="font-bold text-[#003366] hover:underline"
            >
              My Uploaded Notes →
            </Link>
          </span>
          <span className="font-mono text-[11px]">
            Keyboard shortcuts: Ctrl+B Bold • Ctrl+I Italic • Ctrl+U Underline
          </span>
        </div>
      </div>
    </div>
  );
};
