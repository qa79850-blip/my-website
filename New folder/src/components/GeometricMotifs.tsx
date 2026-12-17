import React from 'react';

export function NoorLogoMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1.25"
        y="1.25"
        width="29.5"
        height="29.5"
        rx="6"
        stroke="#D6B45C"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <path
        d="M17.8 7.5C13.05 7.5 9.2 11.35 9.2 16.1C9.2 20.85 13.05 24.7 17.8 24.7C20.12 24.7 22.23 23.78 23.78 22.28C21.09 22.86 18.18 21.77 16.58 19.38C14.65 16.51 15.42 12.63 18.29 10.71C19.46 9.92 20.81 9.58 22.14 9.68C20.88 8.33 19.42 7.5 17.8 7.5Z"
        fill="#D6B45C"
      />
      <path
        d="M22.4 11.2L23.02 12.68L24.5 13.3L23.02 13.92L22.4 15.4L21.78 13.92L20.3 13.3L21.78 12.68L22.4 11.2Z"
        fill="#E7CC83"
      />
    </svg>
  );
}

export function IslamicCornerOrnament({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M64 1H17C8.163 1 1 8.163 1 17V64"
        stroke="#D6B45C"
        strokeOpacity="0.22"
        strokeWidth="1"
      />
      <path
        d="M46 1L32 15L18 1"
        stroke="#D6B45C"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      <path
        d="M1 46L15 32L1 18"
        stroke="#D6B45C"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      <polygon
        points="15,9 21,15 15,21 9,15"
        stroke="#D6B45C"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
    </svg>
  );
}

export function IslamicDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-[rgba(214,180,92,0.45)]" />
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#D6B45C]" fill="none">
        <polygon
          points="12,2 15,9 22,12 15,15 12,22 9,15 2,12 9,9"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="rgba(214,180,92,0.12)"
        />
      </svg>
      <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-[rgba(214,180,92,0.45)]" />
    </div>
  );
}

export function IslamicLatticeBackdrop() {
  const patternId = React.useId();
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
      aria-hidden="true"
    >
      <defs>
        <pattern id={patternId} width="72" height="72" patternUnits="userSpaceOnUse">
          <polygon
            points="36,4 45,27 68,36 45,45 36,68 27,45 4,36 27,27"
            fill="none"
            stroke="#D6B45C"
            strokeWidth="0.9"
          />
          <rect
            x="16"
            y="16"
            width="40"
            height="40"
            fill="none"
            stroke="#D6B45C"
            strokeWidth="0.6"
            transform="rotate(45 36 36)"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
