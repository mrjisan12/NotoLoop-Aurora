'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Quote,
  Heading2,
  Heading3,
  Link2,
  Code,
  Undo2,
  Redo2,
  RemoveFormatting,
} from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  value,
  onChange,
  placeholder = 'Write your study tips, exam guide, or article here...',
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');

  // Sync external value changes (e.g. when switching to Edit mode or resetting form)
  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    if (el.innerHTML !== value) {
      el.innerHTML = value || '';
    }
  }, [value]);

  const exec = (command: string, commandValue?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, commandValue);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const applyLink = () => {
    const cleaned = linkUrl.trim();
    if (cleaned && (cleaned.startsWith('http://') || cleaned.startsWith('https://') || cleaned.startsWith('/'))) {
      exec('createLink', cleaned);
    }
    setLinkUrl('');
    setShowLinkInput(false);
  };

  const toolbarButtons = [
    { label: 'Bold', icon: Bold, action: () => exec('bold') },
    { label: 'Italic', icon: Italic, action: () => exec('italic') },
    { label: 'Underline', icon: Underline, action: () => exec('underline') },
    { label: 'Heading 2', icon: Heading2, action: () => exec('formatBlock', '<h2>') },
    { label: 'Heading 3', icon: Heading3, action: () => exec('formatBlock', '<h3>') },
    { label: 'Bullet List', icon: List, action: () => exec('insertUnorderedList') },
    { label: 'Numbered List', icon: ListOrdered, action: () => exec('insertOrderedList') },
    { label: 'Quote', icon: Quote, action: () => exec('formatBlock', '<blockquote>') },
    { label: 'Code Block', icon: Code, action: () => exec('formatBlock', '<pre>') },
    { label: 'Clear Formatting', icon: RemoveFormatting, action: () => exec('removeFormat') },
    { label: 'Undo', icon: Undo2, action: () => exec('undo') },
    { label: 'Redo', icon: Redo2, action: () => exec('redo') },
  ];

  const isEmpty = !value || value === '<br>' || value === '<p><br></p>';

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden focus-within:ring-2 focus-within:ring-[#84CC16] focus-within:border-[#84CC16] transition-all">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 px-3 py-2 bg-slate-50 border-b border-slate-200">
        {toolbarButtons.map((btn) => {
          const Icon = btn.icon;
          return (
            <button
              key={btn.label}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                btn.action();
              }}
              title={btn.label}
              aria-label={btn.label}
              className="p-1.5 rounded-lg text-slate-600 hover:text-[#003366] hover:bg-slate-200/70 transition-colors cursor-pointer"
            >
              <Icon className="w-4 h-4" />
            </button>
          );
        })}

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            setShowLinkInput((prev) => !prev);
          }}
          title="Insert Link"
          aria-label="Insert Link"
          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
            showLinkInput
              ? 'bg-[#003366] text-white'
              : 'text-slate-600 hover:text-[#003366] hover:bg-slate-200/70'
          }`}
        >
          <Link2 className="w-4 h-4" />
        </button>
      </div>

      {/* Inline Link Input */}
      {showLinkInput && (
        <div className="flex items-center gap-2 px-3 py-2 bg-slate-50/70 border-b border-slate-200">
          <input
            type="url"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://example.com or /resources/..."
            className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-[#003366]"
          />
          <button
            type="button"
            onClick={applyLink}
            className="px-3 py-1.5 rounded-lg bg-[#003366] text-white text-xs font-bold cursor-pointer"
          >
            Add Link
          </button>
          <button
            type="button"
            onClick={() => setShowLinkInput(false)}
            className="px-2.5 py-1.5 rounded-lg text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Editable Content Area */}
      <div className="relative">
        {isEmpty && (
          <div className="pointer-events-none absolute top-3.5 left-4 text-xs sm:text-sm text-slate-400">
            {placeholder}
          </div>
        )}
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={(e) => onChange(e.currentTarget.innerHTML)}
          className="min-h-[240px] max-h-[460px] overflow-y-auto px-4 py-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed focus:outline-none prose prose-sm max-w-none prose-headings:text-[#003366] prose-headings:font-bold prose-a:text-[#003366] prose-a:underline"
        />
      </div>
    </div>
  );
};
