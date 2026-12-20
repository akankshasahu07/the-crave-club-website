import React from 'react';

interface BrandEmblemProps {
  className?: string;
  inverted?: boolean;
}

export const BrandEmblem: React.FC<BrandEmblemProps> = ({
  className = 'w-11 h-11',
  inverted = false,
}) => {
  const outer = inverted ? '#F9B21A' : '#0D2240';
  const innerBg = inverted ? '#132B4F' : '#FDF6EC';
  const stroke = inverted ? '#FDF6EC' : '#0D2240';
  const accent = '#F9B21A';
  const flame = '#E32619';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" fill={outer} />
      <circle cx="32" cy="32" r="25" fill={innerBg} stroke={accent} strokeWidth="2" />
      <path
        d="M17 38C17 29.7157 23.7157 23 32 23C40.2843 23 47 29.7157 47 38H17Z"
        fill={accent}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M14 41.5H50"
        stroke={stroke}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M29 22C29 18.8 32 16 32 13C32 16 35 18.8 35 22"
        stroke={flame}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32.5" r="2.2" fill={outer} />
      <path
        d="M24 46.5H40"
        stroke={flame}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};
