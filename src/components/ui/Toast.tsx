'use client';

import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'success',
  onClose,
}) => {
  const iconMap = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
    error: <AlertCircle className="w-5 h-5 text-rose-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />,
  };

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-50 max-w-[calc(100vw-2rem)] flex items-center gap-3 px-4 py-3 bg-white dark:bg-[#181538] border border-slate-200 dark:border-purple-500/30 rounded-2xl shadow-xl shadow-purple-950/10 animate-in slide-in-from-bottom-5 duration-200">
      {iconMap[type]}
      <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
        {message}
      </span>
      <button
        onClick={onClose}
        className="ml-2 text-slate-400 hover:text-slate-600 dark:hover:text-white"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

