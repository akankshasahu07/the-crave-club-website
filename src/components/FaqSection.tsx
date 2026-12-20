import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../data/pagesData';
import type { FaqItem, RelatedLink } from '../data/seoData';

interface FaqSectionProps {
  heading: string;
  subtitle?: string;
  items: FaqItem[];
  relatedLinks?: RelatedLink[];
  onNavigate?: (page: PageRoute, sectionId?: string) => void;
  variant?: 'light' | 'navy' | 'about';
  displayFontVar?: string;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  heading,
  subtitle,
  items,
  relatedLinks = [],
  onNavigate,
  variant = 'light',
  displayFontVar = 'var(--font-headline)',
}) => {
  const isLight = variant === 'light';
  const isAbout = variant === 'about';

  const sectionClasses = isLight
    ? 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16'
    : isAbout
    ? 'max-w-7xl mx-auto px-6 lg:px-8 pb-16'
    : 'bg-mag-obsidian border-b border-mag-border py-14 lg:py-16 px-6 lg:px-12';

  const innerClasses = isLight
    ? 'rounded-3xl bg-surface-card border border-outline-soft/80 p-8 lg:p-10 shadow-xs flex flex-col gap-8'
    : isAbout
    ? 'rounded-3xl bg-about-surface-low border border-about-outline p-8 lg:p-10 flex flex-col gap-8'
    : 'max-w-7xl mx-auto rounded-2xl bg-mag-roast border border-mag-border p-8 lg:p-10 flex flex-col gap-8';

  const kickerClass = isLight
    ? 'text-xs font-bold uppercase tracking-wider text-brand-red'
    : 'font-mono text-xs uppercase tracking-widest text-brand-gold';

  const h2Class = isLight
    ? 'text-2xl sm:text-3xl font-semibold text-brand-navy leading-tight'
    : isAbout
    ? 'text-2xl sm:text-3xl font-semibold text-brand-cream leading-tight'
    : 'text-3xl sm:text-4xl font-bold text-mag-ivory leading-tight';

  const subtitleClass = isLight
    ? 'text-sm sm:text-base text-ink-muted max-w-2xl'
    : isAbout
    ? 'text-sm sm:text-base text-about-muted max-w-2xl'
    : 'text-sm sm:text-base text-mag-sand max-w-2xl';

  const cardClass = isLight
    ? 'rounded-2xl bg-surface-low border border-outline-soft/70 p-6 flex flex-col gap-2'
    : isAbout
    ? 'rounded-2xl bg-about-surface border border-about-outline p-6 flex flex-col gap-2'
    : 'rounded-2xl bg-mag-charcoal border border-mag-border p-6 flex flex-col gap-2';

  const h3Class = isLight
    ? 'text-base sm:text-lg font-bold text-brand-navy leading-snug'
    : isAbout
    ? 'text-base sm:text-lg font-bold text-brand-cream leading-snug'
    : 'text-lg font-bold text-mag-ivory leading-snug';

  const answerClass = isLight
    ? 'text-sm sm:text-[15px] text-ink-muted leading-relaxed'
    : isAbout
    ? 'text-sm sm:text-[15px] text-about-muted leading-relaxed'
    : 'text-sm text-mag-sand leading-relaxed';

  const linkRowBorder = isLight
    ? 'border-t border-outline-soft/70'
    : isAbout
    ? 'border-t border-about-outline'
    : 'border-t border-mag-border';

  const linkClass = isLight
    ? 'inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy hover:text-brand-red underline-offset-4 hover:underline transition-colors'
    : 'inline-flex items-center gap-1.5 text-sm font-bold text-brand-gold hover:text-brand-cream underline-offset-4 hover:underline transition-colors';

  const labelClass = isLight
    ? 'text-xs font-bold uppercase tracking-wider text-ink-muted'
    : 'font-mono text-xs uppercase tracking-widest text-mag-sand';

  return (
    <section className={sectionClasses} aria-labelledby="faq-heading">
      <div className={innerClasses}>
        <div className="flex flex-col gap-2">
          <span className={kickerClass}>Frequently Asked Questions</span>
          <h2
            id="faq-heading"
            className={h2Class}
            style={{ fontFamily: displayFontVar }}
          >
            {heading}
          </h2>
          {subtitle && <p className={subtitleClass}>{subtitle}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((faq) => (
            <article key={faq.question} className={cardClass}>
              <h3 className={h3Class}>{faq.question}</h3>
              <p className={answerClass}>{faq.answer}</p>
            </article>
          ))}
        </div>

        {relatedLinks.length > 0 && (
          <nav
            aria-label="Explore related pages"
            className={`${linkRowBorder} pt-6 flex flex-wrap items-center justify-between gap-4`}
          >
            <span className={labelClass}>Explore More</span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {relatedLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate(link.route);
                    }
                  }}
                  className={linkClass}
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </section>
  );
};
