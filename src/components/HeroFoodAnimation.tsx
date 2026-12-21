import React, { useEffect, useRef, useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { HERO_FALLBACK_IMAGE } from '../data/kitchenData';

interface HeroFoodAnimationProps {
  heroSrc: string;
  imgError: boolean;
  onHeroError: () => void;
}

const HERO_VIDEO_SRC =
  '/assets/aistudio/Food_assembly_animation_prompt_463457fa_1080p_6eb4fde3.mp4';

export const HeroFoodAnimation: React.FC<HeroFoodAnimationProps> = ({
  heroSrc,
  imgError,
  onHeroError,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoError, setVideoError] = useState(false);
  const [posterSrc, setPosterSrc] = useState(heroSrc);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Sync poster fallback safely (falls back to local hero image if remote poster cannot load)
  useEffect(() => {
    setPosterSrc(heroSrc);
    if (!heroSrc || heroSrc === HERO_FALLBACK_IMAGE) return;

    const probe = new Image();
    probe.referrerPolicy = 'no-referrer';
    probe.onerror = () => setPosterSrc(HERO_FALLBACK_IMAGE);
    probe.src = heroSrc;

    return () => {
      probe.onerror = null;
    };
  }, [heroSrc]);

  // Listen for OS reduced-motion preference changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Ensure muted autoplay kicks off reliably across desktop and mobile browsers
  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoError || prefersReducedMotion) return;

    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Ignore transient autoplay rejection; browser keeps poster visible until allowed
      });
    }
  }, [videoError, prefersReducedMotion]);

  if (videoError || prefersReducedMotion) {
    if (imgError) {
      return (
        <div className="w-full aspect-video bg-gradient-to-br from-brand-navy via-[#18345C] to-brand-espresso flex flex-col items-center justify-center gap-3 px-6 text-center text-brand-cream">
          <UtensilsCrossed className="w-12 h-12 text-brand-gold" aria-hidden="true" />
          <p
            className="text-2xl sm:text-3xl font-bold"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            The Crave Club Kitchen Spread
          </p>
          <p className="text-sm text-brand-cream/80 max-w-md">
            Double smash burgers, loaded cheddar fries, and stone-baked pepperoni pizza prepared fresh to order.
          </p>
        </div>
      );
    }

    return (
      <div className="relative w-full aspect-video overflow-hidden bg-brand-navy">
        <img
          src={posterSrc}
          alt="The Crave Club signature spread featuring double smash burger with rising steam, loaded fries, and stone-baked pepperoni pizza"
          width={960}
          height={536}
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          onError={onHeroError}
          className="w-full h-full object-contain block"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-video overflow-hidden bg-[#0E0906]">
      <video
        ref={videoRef}
        src={HERO_VIDEO_SRC}
        poster={posterSrc}
        width={1920}
        height={1080}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label="Food assembly animation showcasing double smash burger, crispy loaded fries, and stone-baked pepperoni pizza"
        onError={() => setVideoError(true)}
        className="w-full h-full object-contain block"
      />
    </div>
  );
};
