import React from 'react';

interface LogoProps {
  variant?: 'full' | 'icon' | 'wordmark';
  theme?: 'dark' | 'light';
  className?: string;
  size?: number;
}

/**
 * IDK brand logo — inline SVG component with neon glow aesthetic
 */
export default function Logo({
  variant = 'full',
  theme = 'dark',
  className = '',
  size = 40,
}: LogoProps) {
  const isDark = theme === 'dark';

  const iconSize = size;
  const fontSize = size * 0.7;

  const NeonIcon = () => (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="drop-shadow-[0_0_8px_rgba(255,45,117,0.7)]"
    >
      {/* Outer Neon Glow Circle */}
      <circle
        cx="50"
        cy="50"
        r="42"
        stroke="#FF2D75"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.9"
        className="animate-pulse"
      />
      
      {/* Inner Neon Bolt / N-Glow shape */}
      <path
        d="M44 26L30 52H48L42 74L68 44H50L58 26Z"
        fill="url(#neon-grad)"
        stroke="#00F0FF"
        strokeWidth="2"
        strokeLinejoin="round"
        filter="drop-shadow(0 0 4px #00F0FF)"
      />

      <defs>
        <linearGradient id="neon-grad" x1="30" y1="26" x2="68" y2="74" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF2D75" />
          <stop offset="0.5" stopColor="#9945FF" />
          <stop offset="1" stopColor="#00F0FF" />
        </linearGradient>
      </defs>
    </svg>
  );

  const Wordmark = () => (
    <span
      className="font-bold tracking-tight text-white flex items-center gap-0.5"
      style={{
        fontSize: `${fontSize}px`,
        lineHeight: 1,
        fontFamily: 'var(--font-poppins), Poppins, sans-serif',
      }}
    >
      <span className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">ID</span>
      <span className="text-brand-pink drop-shadow-[0_0_10px_rgba(255,45,117,0.8)]">K</span>
    </span>
  );

  return (
    <div
      className={`inline-flex items-center gap-2.5 ${className}`}
      role="img"
      aria-label="IDK — Premium Custom LED Neon Signs"
    >
      {(variant === 'full' || variant === 'icon') && <NeonIcon />}
      {(variant === 'full' || variant === 'wordmark') && <Wordmark />}
    </div>
  );
}

