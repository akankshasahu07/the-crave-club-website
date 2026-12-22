import React, { useState } from 'react';
import { BRAND_LOGO_URL } from '../data/kitchenData';
import { BrandEmblem } from './BrandEmblem';
import type { PageRoute } from '../data/pagesData';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-brand-navy text-brand-cream border-t border-brand-cream/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
        <div className="md:col-span-5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            {!logoError ? (
              <img
                src={BRAND_LOGO_URL}
                alt="The Crave Club cloud kitchen logo"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={() => setLogoError(true)}
                className="h-10 w-auto object-contain shrink-0"
              />
            ) : (
              <BrandEmblem className="w-10 h-10 shrink-0" inverted />
            )}
            <span
              className="text-xl font-bold text-brand-cream"
              style={{ fontFamily: 'var(--font-headline)' }}
            >
              The Crave Club
            </span>
          </div>
          <p className="text-sm text-brand-cream/80 max-w-sm leading-relaxed">
            Good Food. Great Mood. Cloud kitchen serving fresh burgers, pizza, pasta, loaded fries, and house desserts.
          </p>
        </div>

        <div className="md:col-span-4 flex flex-col gap-3">
          <p className="text-sm font-bold text-brand-gold">Pages</p>
          <div className="grid grid-cols-2 gap-y-2 gap-x-4">
            <a
              href="/"
              onClick={(e) => { e.preventDefault(); onNavigate('home'); }}
              className="text-left text-sm text-brand-cream/90 hover:text-brand-gold transition-colors"
            >
              Home
            </a>
            <a
              href="/menu"
              onClick={(e) => { e.preventDefault(); onNavigate('menu'); }}
              className="text-left text-sm text-brand-cream/90 hover:text-brand-gold transition-colors"
            >
              Menu
            </a>
            <a
              href="/offers-and-combos"
              onClick={(e) => { e.preventDefault(); onNavigate('offers'); }}
              className="text-left text-sm text-brand-cream/90 hover:text-brand-gold transition-colors"
            >
              Offers &amp; Combos
            </a>
            <a
              href="/about-us"
              onClick={(e) => { e.preventDefault(); onNavigate('about'); }}
              className="text-left text-sm text-brand-cream/90 hover:text-brand-gold transition-colors"
            >
              About Us
            </a>
            <a
              href="/blog"
              onClick={(e) => { e.preventDefault(); onNavigate('blog'); }}
              className="text-left text-sm text-brand-cream/90 hover:text-brand-gold transition-colors"
            >
              Blog
            </a>
            <a
              href="/contact-us"
              onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}
              className="text-left text-sm text-brand-cream/90 hover:text-brand-gold transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2.5">
          <p className="text-sm font-bold text-brand-gold">Order Enquiries</p>
          <a
            href="mailto:craveclub.lowerparel@gmail.com"
            className="text-sm text-brand-cream/90 hover:text-brand-gold transition-colors break-all"
          >
            craveclub.lowerparel@gmail.com
          </a>
          <p className="text-xs text-brand-cream/75 leading-relaxed">
            Bay 22, Kamala Mills Compound, Lower Parel, Mumbai 400013
          </p>
          <p className="text-sm text-brand-cream/70 pt-1">© 2026 The Crave Club</p>
        </div>
      </div>
    </footer>
  );
};
