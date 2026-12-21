import React, { useState } from 'react';
import { PackageCheck, ShieldCheck } from 'lucide-react';
import { BRAND_LOGO_URL } from '../data/kitchenData';
import { BrandEmblem } from './BrandEmblem';

export const AboutSection: React.FC = () => {
  const [logoError, setLogoError] = useState(false);

  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 scroll-mt-20"
    >
      <div className="rounded-3xl bg-surface-container border border-outline-soft/70 p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start justify-center gap-4 text-center lg:text-left">
          {!logoError ? (
            <img
              src={BRAND_LOGO_URL}
              alt="The Crave Club cloud kitchen emblem"
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              onError={() => setLogoError(true)}
              className="w-44 h-auto object-contain"
            />
          ) : (
            <div className="flex items-center gap-4">
              <BrandEmblem className="w-20 h-20 sm:w-24 sm:h-24 shrink-0" />
              <div>
                <p
                  className="text-2xl sm:text-3xl font-bold text-brand-navy leading-tight"
                  style={{ fontFamily: 'var(--font-headline)' }}
                >
                  The Crave Club
                </p>
                <p className="text-sm font-semibold text-ink-muted mt-1">
                  Good Food. Great Mood.
                </p>
              </div>
            </div>
          )}
          <p className="text-sm text-ink-muted">
            Serving Lower Parel, Worli Sea Face, Prabhadevi &amp; Nariman Point, Mumbai
          </p>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-4">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-brand-navy leading-tight text-balance"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            Built for Delivery, Never Compromised.
          </h2>
          <p className="text-base sm:text-lg text-ink-primary/90 leading-relaxed text-pretty">
            As a dedicated cloud kitchen, every square foot of The Crave Club is engineered for speed, heat retention, and bold flavor. From ventilated fry boxes to chilled tiramisu sleeves, your order arrives tasting like it just left the pass.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-brand-navy shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm sm:text-base font-bold text-brand-navy">Small-Batch Prep</p>
                <p className="text-sm text-ink-muted leading-snug">
                  Sauces, dough, and desserts made fresh daily.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <PackageCheck className="w-5 h-5 text-brand-navy shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm sm:text-base font-bold text-brand-navy">Tamper-Sealed Boxes</p>
                <p className="text-sm text-ink-muted leading-snug">
                  Thermal-lined packaging keeps crunch intact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
