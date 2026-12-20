import React, { useState } from 'react';
import { ArrowRight, Flame } from 'lucide-react';
import { HERO_FALLBACK_IMAGE, HERO_IMAGE } from '../data/kitchenData';
import { HeroFoodAnimation } from './HeroFoodAnimation';

interface HeroSectionProps {
  onAddHouseFavorite: () => void;
  onExploreMenu?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onAddHouseFavorite,
  onExploreMenu,
}) => {
  const [heroSrc, setHeroSrc] = useState(HERO_IMAGE);
  const [imgError, setImgError] = useState(false);

  const handleHeroError = () => {
    if (heroSrc === HERO_IMAGE) {
      setHeroSrc(HERO_FALLBACK_IMAGE);
    } else {
      setImgError(true);
    }
  };

  return (
    <section
      id="top"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16 flex flex-col gap-10 lg:gap-12"
    >
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-5 sm:gap-6">
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy">
          <Flame className="w-4 h-4 text-brand-red shrink-0" aria-hidden="true" />
          <span>Good Food. Great Mood.</span>
        </div>

        <h1
          className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-brand-navy leading-[1.1] tracking-[-0.02em] text-balance"
          style={{ fontFamily: 'var(--font-headline)' }}
        >
          Cravings. Delivered Fresh From Our Kitchen.
        </h1>

        <p className="text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed text-pretty">
          Smash burgers, loaded fries, stone-baked pizzas, creamy pastas, and house tiramisu—crafted to order for solo cravings, group feasts, and direct email catering enquiries.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-1">
          <a
            href="#enquiry"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-brand-gold text-brand-navy text-sm sm:text-[15px] font-bold shadow-xs hover:bg-gold-hover transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
          >
            <span>Send Order Enquiry</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>

          {onExploreMenu ? (
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-brand-navy text-white text-sm sm:text-[15px] font-bold hover:bg-navy-hover transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
            >
              <span>Explore Full Menu</span>
            </button>
          ) : (
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-brand-navy text-white text-sm sm:text-[15px] font-bold hover:bg-navy-hover transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
            >
              <span>Explore Full Menu</span>
            </a>
          )}
        </div>
      </div>

      <div className="rounded-3xl overflow-hidden bg-brand-navy shadow-md">
        <HeroFoodAnimation
          heroSrc={heroSrc}
          imgError={imgError}
          onHeroError={handleHeroError}
        />

        <div className="px-6 sm:px-8 py-6 bg-brand-navy text-brand-cream grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 flex flex-wrap items-center justify-between lg:justify-start gap-4">
            <div>
              <p className="text-sm sm:text-base font-bold text-brand-gold">
                Tonight&apos;s House Favorite
              </p>
              <p className="text-sm text-brand-cream/90">
                Double Smash + Loaded Fries + Cold Brew
              </p>
            </div>
            <button
              type="button"
              onClick={onAddHouseFavorite}
              className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-brand-red-bright text-white text-xs font-bold hover:bg-brand-red transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Add Combo
            </button>
          </div>

          <div className="lg:col-span-6 grid grid-cols-3 gap-4 border-t lg:border-t-0 lg:border-l border-brand-cream/20 pt-5 lg:pt-0 lg:pl-8">
            <div>
              <p
                className="text-xl sm:text-2xl font-bold text-brand-gold tabular-nums"
                style={{ fontFamily: 'var(--font-headline)' }}
              >
                10
              </p>
              <p className="text-xs sm:text-sm text-brand-cream/85">Menu Categories</p>
            </div>
            <div>
              <p
                className="text-xl sm:text-2xl font-bold text-brand-gold tabular-nums"
                style={{ fontFamily: 'var(--font-headline)' }}
              >
                15 min
              </p>
              <p className="text-xs sm:text-sm text-brand-cream/85">Enquiry Reply</p>
            </div>
            <div>
              <p
                className="text-xl sm:text-2xl font-bold text-brand-gold tabular-nums"
                style={{ fontFamily: 'var(--font-headline)' }}
              >
                100%
              </p>
              <p className="text-xs sm:text-sm text-brand-cream/85">Cooked to Order</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
