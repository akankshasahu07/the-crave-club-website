import React, { useState } from 'react';
import { Mail, Menu, X } from 'lucide-react';
import { BRAND_LOGO_URL } from '../data/kitchenData';
import { BrandEmblem } from './BrandEmblem';
import type { PageRoute } from '../data/pagesData';

interface HeaderProps {
  totalItems: number;
  activeSection: string;
  onOpenDrawer: () => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const NAV_LINKS: Array<{
  id: string;
  label: string;
  page: PageRoute;
  sectionId?: string;
}> = [
  { id: 'top', label: 'Home', page: 'home' },
  { id: 'menu', label: 'Menu', page: 'menu' },
  { id: 'offers', label: 'Offers & Combos', page: 'offers' },
  { id: 'about', label: 'About Us', page: 'about' },
  { id: 'blog', label: 'Blog', page: 'blog' },
  { id: 'contact', label: 'Contact Us', page: 'contact' },
];

export const Header: React.FC<HeaderProps> = ({
  totalItems,
  activeSection,
  onOpenDrawer,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <>
      <div className="bg-brand-navy text-brand-cream py-2 px-4 sm:px-6 text-center">
        <p className="text-xs sm:text-sm font-medium leading-snug">
          Kitchen Open Daily 11:00 AM – 11:30 PM
          <span className="mx-2 text-brand-gold" aria-hidden="true">·</span>
          Direct Email &amp; Catering Enquiries Welcome
        </p>
      </div>

      <header className="sticky top-0 z-30 bg-surface-canvas/95 backdrop-blur-sm border-b border-outline-soft/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy rounded-md cursor-pointer"
          >
            {!logoError ? (
              <img
                src={BRAND_LOGO_URL}
                alt="The Crave Club Logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-11 w-auto object-contain shrink-0"
              />
            ) : (
              <BrandEmblem className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
            )}
            <span
              className="hidden sm:inline text-xl font-bold text-brand-navy tracking-tight whitespace-nowrap shrink-0"
              style={{ fontFamily: 'var(--font-headline)' }}
            >
              The Crave Club
            </span>
          </button>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-4 lg:gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              const href =
                link.page === 'menu'
                  ? '#/menu'
                  : link.page === 'offers'
                  ? '#/offers'
                  : link.page === 'about'
                  ? '#/about'
                  : link.page === 'blog'
                  ? '#/blog'
                  : link.page === 'contact'
                  ? '#/contact'
                  : link.sectionId
                  ? `#${link.sectionId}`
                  : '#/';
              return (
                <a
                  key={link.id}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.page, link.sectionId);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-sm font-semibold pb-1 transition-colors duration-150 whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'text-brand-navy border-brand-gold'
                      : 'text-ink-muted border-transparent hover:text-brand-navy hover:border-brand-gold/50'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenDrawer}
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-brand-gold text-brand-navy text-sm font-bold shadow-xs hover:bg-gold-hover transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Order Enquiry</span>
              <span
                className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-brand-red text-white text-xs font-bold tabular-nums"
                aria-label={`${totalItems} items in enquiry`}
              >
                {totalItems}
              </span>
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-low text-brand-navy border border-outline-soft hover:bg-surface-container transition-colors shrink-0 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-outline-soft/70 bg-surface-card px-4 sm:px-6 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              const href =
                link.page === 'menu'
                  ? '#/menu'
                  : link.page === 'offers'
                  ? '#/offers'
                  : link.page === 'about'
                  ? '#/about'
                  : link.page === 'blog'
                  ? '#/blog'
                  : link.page === 'contact'
                  ? '#/contact'
                  : link.sectionId
                  ? `#${link.sectionId}`
                  : '#/';
              return (
                <a
                  key={link.id}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.page, link.sectionId);
                  }}
                  className={`py-2.5 px-3 rounded-lg text-left text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-surface-container text-brand-navy'
                      : 'text-ink-muted hover:bg-surface-low hover:text-brand-navy'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        )}
      </header>
    </>
  );
};
