import React from 'react';
import type { DishIllustrationKey } from '../data/kitchenData';

interface DishIllustrationProps {
  variant: DishIllustrationKey;
  label: string;
}

const VARIANT_META: Record<
  DishIllustrationKey,
  { bg: string; eyebrow: string; title: string; accent: string }
> = {
  sandwich: {
    bg: 'from-[#FDE3D4] via-[#FFF1EA] to-[#F7DECF]',
    eyebrow: 'Toasted Sourdough Press',
    title: 'Club Melt',
    accent: '#0D2240',
  },
  'garlic-bread': {
    bg: 'from-[#FFEADE] via-[#FFF6EC] to-[#F8E0CC]',
    eyebrow: 'Hearth Baked Loaf',
    title: 'Garlic & Herb',
    accent: '#7E5700',
  },
  lasagna: {
    bg: 'from-[#FFDAD4] via-[#FFF1EA] to-[#FFEADE]',
    eyebrow: 'Slow-Simmered Ragu',
    title: 'Baked Layers',
    accent: '#C00001',
  },
  beverage: {
    bg: 'from-[#D6E3FF] via-[#F2F6FC] to-[#E6EEF9]',
    eyebrow: '18-Hour Steep',
    title: 'Cold Brew',
    accent: '#0D2240',
  },
  brownie: {
    bg: 'from-[#EADFD8] via-[#F7F0EA] to-[#E1D0C4]',
    eyebrow: '70% Dark Cocoa',
    title: 'Sea-Salt Fudge',
    accent: '#3D2314',
  },
};

export const DishIllustration: React.FC<DishIllustrationProps> = ({ variant, label }) => {
  const meta = VARIANT_META[variant];

  return (
    <div
      className={`w-full h-48 bg-gradient-to-br ${meta.bg} flex items-center justify-between px-6 border-b border-outline-soft/50 overflow-hidden`}
      role="img"
      aria-label={label}
    >
      <div className="flex flex-col gap-1 max-w-[56%]">
        <span className="text-xs font-semibold tracking-wide text-ink-muted">
          {meta.eyebrow}
        </span>
        <span
          className="text-2xl font-bold leading-tight text-brand-navy"
          style={{ fontFamily: 'var(--font-headline)' }}
        >
          {meta.title}
        </span>
      </div>

      <svg
        viewBox="0 0 112 96"
        className="w-24 h-20 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {variant === 'sandwich' && (
          <>
            <path d="M16 32L56 14L96 32L56 44L16 32Z" fill="#F9B21A" stroke="#0D2240" strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M18 40L56 52L94 40" stroke="#C00001" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18 49L56 61L94 49" stroke="#2D6A4F" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16 58L56 71L96 58L96 67L56 80L16 67V58Z" fill="#E9C89B" stroke="#0D2240" strokeWidth="2.6" strokeLinejoin="round" />
            <circle cx="56" cy="27" r="2.2" fill="#0D2240" />
            <circle cx="42" cy="30" r="1.8" fill="#0D2240" />
            <circle cx="70" cy="30" r="1.8" fill="#0D2240" />
          </>
        )}

        {variant === 'garlic-bread' && (
          <>
            <rect x="14" y="28" width="84" height="44" rx="20" fill="#F3CFA0" stroke="#3D2314" strokeWidth="2.6" />
            <path d="M34 30L28 70" stroke="#7E5700" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M56 29L50 71" stroke="#7E5700" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M78 30L72 70" stroke="#7E5700" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="42" cy="48" r="2.8" fill="#F9B21A" />
            <circle cx="64" cy="45" r="3" fill="#2D6A4F" />
            <circle cx="84" cy="52" r="2.4" fill="#F9B21A" />
            <circle cx="24" cy="54" r="2.2" fill="#2D6A4F" />
          </>
        )}

        {variant === 'lasagna' && (
          <>
            <rect x="14" y="24" width="84" height="50" rx="8" fill="#FFFFFF" stroke="#0D2240" strokeWidth="2.6" />
            <rect x="20" y="31" width="72" height="10" rx="3" fill="#F9B21A" />
            <rect x="20" y="44" width="72" height="8" rx="2" fill="#C00001" />
            <rect x="20" y="55" width="72" height="8" rx="2" fill="#F5DFC6" stroke="#3D2314" strokeWidth="1.2" />
            <path d="M28 31C32 23 42 23 46 31M54 31C58 22 70 22 74 31" stroke="#C00001" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}

        {variant === 'beverage' && (
          <>
            <path d="M62 12L56 36" stroke="#C00001" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M32 28H80L73 82H39L32 28Z" fill="#0D2240" stroke="#0D2240" strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M35 38H77L75.2 50H36.8L35 38Z" fill="#F9B21A" />
            <rect x="44" y="54" width="12" height="11" rx="2" fill="#FDF6EC" fillOpacity="0.85" transform="rotate(-10 44 54)" />
            <rect x="57" y="61" width="10" height="10" rx="2" fill="#FDF6EC" fillOpacity="0.65" transform="rotate(8 57 61)" />
            <path d="M29 28H83" stroke="#0D2240" strokeWidth="3.2" strokeLinecap="round" />
          </>
        )}

        {variant === 'brownie' && (
          <>
            <path d="M20 44L56 26L92 44L56 62L20 44Z" fill="#5A331E" stroke="#261910" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M20 44V63L56 80V62L20 44Z" fill="#3D2314" stroke="#261910" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M92 44V63L56 80V62L92 44Z" fill="#2A170D" stroke="#261910" strokeWidth="2.4" strokeLinejoin="round" />
            <circle cx="48" cy="40" r="2" fill="#FDF6EC" />
            <circle cx="63" cy="44" r="1.8" fill="#FDF6EC" />
            <circle cx="53" cy="50" r="1.5" fill="#FDF6EC" />
            <path d="M38 42L48 37" stroke="#FDF6EC" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
};
