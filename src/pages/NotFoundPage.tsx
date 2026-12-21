import React from 'react';
import type { PageRoute } from '../data/pagesData';

interface NotFoundPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-canvas text-ink-primary px-4 sm:px-6 py-12">
      <main className="w-full max-w-lg rounded-3xl bg-surface-card border border-outline-soft p-8 sm:p-10 text-center shadow-xs flex flex-col items-center gap-5">
        <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-brand-red text-white text-xs font-bold uppercase tracking-wider">
          Error 404
        </span>
        <h1
          className="text-3xl sm:text-4xl font-bold text-brand-navy leading-tight"
          style={{ fontFamily: 'var(--font-headline)' }}
        >
          We Couldn&apos;t Find That Page.
        </h1>
        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
          The page you requested does not exist or may have moved. Head back to
          The Crave Club homepage or browse our menu.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-brand-gold text-brand-navy text-sm font-bold hover:bg-gold-hover transition-colors"
          >
            Go to Homepage
          </a>
          <a
            href="/menu"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('menu');
            }}
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-brand-navy text-brand-cream text-sm font-bold hover:bg-navy-hover transition-colors"
          >
            View Menu
          </a>
        </div>
        <nav
          aria-label="Available pages"
          className="w-full pt-5 border-t border-outline-soft/70 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold text-brand-navy"
        >
          <a
            href="/offers-and-combos"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('offers');
            }}
            className="hover:text-brand-red underline-offset-4 hover:underline"
          >
            Offers &amp; Combos
          </a>
          <a
            href="/about-us"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('about');
            }}
            className="hover:text-brand-red underline-offset-4 hover:underline"
          >
            About Us
          </a>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('blog');
            }}
            className="hover:text-brand-red underline-offset-4 hover:underline"
          >
            Blog
          </a>
          <a
            href="/contact-us"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="hover:text-brand-red underline-offset-4 hover:underline"
          >
            Contact Us
          </a>
        </nav>
      </main>
    </div>
  );
};
