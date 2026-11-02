import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'accent' | 'cyan' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  isLoading?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  className = '',
  disabled,
  children,
  ...props
}) => {
  const variantStyles = {
    primary:
      'bg-[#003366] hover:bg-[#002244] text-white border border-[#8BD81B]/60 hover:border-[#8BD81B] shadow-sm hover:shadow-md transition-all active:scale-[0.98]',
    accent:
      'bg-gradient-to-r from-[#009CD4] via-[#8BD81B] to-[#84CC16] hover:brightness-105 text-[#003366] font-bold shadow-sm shadow-[#8BD81B]/20 active:scale-[0.98]',
    cyan:
      'bg-[#009CD4] hover:bg-[#0074B8] text-white shadow-sm shadow-[#009CD4]/20 active:scale-[0.98]',
    secondary:
      'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-colors',
    outline:
      'border-2 border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white transition-all',
    ghost:
      'text-slate-700 hover:text-[#003366] hover:bg-slate-100 transition-colors',
    danger:
      'bg-rose-600 hover:bg-rose-700 text-white shadow-sm shadow-rose-600/20 active:scale-[0.98]',
    dark:
      'bg-[#002244] hover:bg-[#001A33] text-white border border-slate-700 shadow-md',
  };

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 rounded-lg font-medium gap-1.5',
    md: 'text-sm px-4 py-2 rounded-xl font-semibold gap-2',
    lg: 'text-base px-6 py-3 rounded-2xl font-bold gap-2.5',
  };

  return (
    <button
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${sizeStyles[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
          Loading...
        </>
      ) : (
        children
      )}
    </button>
  );
};
