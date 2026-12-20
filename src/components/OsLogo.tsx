import React from 'react';

interface OsLogoProps {
  os: 'unix' | 'linux';
  size?: 'sm' | 'lg';
}

export function OsLogo({ os, size = 'lg' }: OsLogoProps) {
  const dim = size === 'sm' ? 'h-6 w-6' : 'h-14 w-14';

  if (os === 'unix') {
    return (
      <svg
        viewBox="0 0 64 64"
        className={`${dim} shrink-0`}
        role="img"
        aria-label="โลโก้ระบบปฏิบัติการ UNIX"
      >
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="12"
          fill="#1B2A3D"
        />
        <rect
          x="6"
          y="6"
          width="52"
          height="52"
          rx="9"
          fill="none"
          stroke="#EDE3C8"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        {/* Classic Terminal Prompt Emblem */}
        <path
          d="M17 21 L25 27 L17 33"
          fill="none"
          stroke="#EDE3C8"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="28"
          y1="33"
          x2="42"
          y2="33"
          stroke="#5C1F2E"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Clean UNIX Monogram */}
        <text
          x="32"
          y="48"
          textAnchor="middle"
          fill="#EDE3C8"
          fontSize="11.5"
          fontWeight="700"
          letterSpacing="1.6"
          fontFamily="IBM Plex Mono, monospace"
        >
          UNIX
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      className={`${dim} shrink-0`}
      role="img"
      aria-label="โลโก้ระบบปฏิบัติการ Linux"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="12"
        fill="#FBF8F0"
        stroke="#1B2A3D"
        strokeOpacity="0.2"
        strokeWidth="1.5"
      />
      {/* Minimalist Tux Penguin Editorial Mark */}
      {/* Body */}
      <path
        d="M32 10 C24 10 21 17 21 25 C21 30 16 37 16 44 C16 50 23 53 32 53 C41 53 48 50 48 44 C48 37 43 30 43 25 C43 17 40 10 32 10 Z"
        fill="#1B2A3D"
      />
      {/* Belly */}
      <ellipse cx="32" cy="40" rx="10.5" ry="11.5" fill="#FBF8F0" />
      {/* Flippers */}
      <path
        d="M21 29 C16 33 14 39 16 42 C18 42 20 38 22 34 Z"
        fill="#1B2A3D"
      />
      <path
        d="M43 29 C48 33 50 39 48 42 C46 42 44 38 42 34 Z"
        fill="#1B2A3D"
      />
      {/* Eyes */}
      <ellipse cx="28" cy="21" rx="2.6" ry="3.2" fill="#FBF8F0" />
      <ellipse cx="36" cy="21" rx="2.6" ry="3.2" fill="#FBF8F0" />
      <circle cx="28.6" cy="21.4" r="1.35" fill="#1B2A3D" />
      <circle cx="35.4" cy="21.4" r="1.35" fill="#1B2A3D" />
      {/* Beak (Burgundy accent) */}
      <path
        d="M26.8 25.5 Q32 23 37.2 25.5 Q32 30.2 26.8 25.5 Z"
        fill="#5C1F2E"
      />
      {/* Feet (Burgundy accent) */}
      <ellipse cx="24" cy="52" rx="5.5" ry="2.8" fill="#5C1F2E" />
      <ellipse cx="40" cy="52" rx="5.5" ry="2.8" fill="#5C1F2E" />
    </svg>
  );
}
