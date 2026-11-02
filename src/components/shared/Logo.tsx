import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  href?: string;
  iconOnly?: boolean;
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  size = 'md',
  className = '',
  href = '/',
  iconOnly = false,
  showTagline = true,
}) => {
  const isDark = variant === 'dark';

  // Dimension presets maintaining the 3.48 : 1 aspect ratio of the official logo
  const logoDimensions = {
    sm: { width: 110, height: 32 },
    md: { width: 146, height: 42 },
    lg: { width: 175, height: 50 },
    xl: { width: 220, height: 63 },
  };

  const iconDimensions = {
    sm: { width: 32, height: 32 },
    md: { width: 40, height: 40 },
    lg: { width: 52, height: 52 },
    xl: { width: 64, height: 64 },
  };

  const imageElement = iconOnly ? (
    <Image
      src="/notoloop-icon.png"
      alt="Notoloop Icon"
      width={iconDimensions[size].width}
      height={iconDimensions[size].height}
      className={`object-contain transition-transform duration-200 group-hover:scale-105 shrink-0 ${className}`}
      priority
    />
  ) : (
    <Image
      src="/notoloop-logo.png"
      alt="Notoloop - empowering students"
      width={logoDimensions[size].width}
      height={logoDimensions[size].height}
      className={`object-contain transition-transform duration-200 group-hover:scale-[1.02] shrink-0 ${className}`}
      priority
    />
  );

  const content = isDark ? (
    <div
      className={`group inline-flex items-center select-none bg-white/95 hover:bg-white px-3 py-1.5 rounded-xl shadow-sm border border-white/20 backdrop-blur-sm transition-all duration-200 ${className}`}
    >
      {imageElement}
    </div>
  ) : (
    <div className={`group inline-flex items-center select-none ${className}`}>
      {imageElement}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center focus:outline-none">
        {content}
      </Link>
    );
  }

  return content;
};
