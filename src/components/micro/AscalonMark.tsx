import React, { useId } from 'react';

export interface AscalonMarkProps {
  className?: string;
  size?: number;
  decorative?: boolean;
}

/** Crisp geometric Ascalon.fun monogram SVG with collision-safe gradient IDs. */
export function AscalonMark({
  className,
  size = 36,
  decorative = true,
}: AscalonMarkProps) {
  const gradientId = useId();

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'Ascalon.fun'}
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="32"
          y1="2"
          x2="32"
          y2="62"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#162033" />
          <stop offset="100%" stopColor="#0b101b" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        fill={`url(#${gradientId})`}
        stroke="#2c3a54"
        strokeWidth="2"
      />
      <path
        d="M 30.8 12 H 33.2 L 52 52 H 43.2 L 32 28.2 L 20.8 52 H 12 Z"
        fill="#f8fafc"
      />
      <path
        d="M 32 38.5 L 38.5 48.5 L 32 45.8 L 25.5 48.5 Z"
        fill="#38bdf8"
      />
    </svg>
  );
}
