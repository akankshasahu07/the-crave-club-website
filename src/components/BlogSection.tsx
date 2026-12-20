import React, { useEffect, useState } from 'react';
import { ArrowRight, Plus, X } from 'lucide-react';
import {
  BLOG_ARTICLES,
  formatCurrency,
  MENU_DISHES,
  type BlogArticle,
  type MenuDish,
} from '../data/kitchenData';

interface BlogSectionProps {
  onAddDish: (dish: MenuDish) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ onAddDish }) => {
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeArticle]);

  const pairedDish = activeArticle
    ? MENU_DISHES.find((d) => d.id === activeArticle.pairedDishId)
    : undefined;

  return (
    <>
      <section
        id="blog"
        className="bg-surface-low py-16 lg:py-20 border-y border-outline-soft/70 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-2">
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-brand-navy leading-tight text-balance"
              style={{ fontFamily: 'var(--font-headline)' }}
            >
              From The Crave Blog
            </h2>
            <p className="text-sm sm:text-base text-ink-muted">
              Kitchen stories, secret sauce notes, and pairing guides.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {BLOG_ARTICLES.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => setActiveArticle(article)}
                className="text-left h-full rounded-2xl bg-surface-card border border-outline-soft/80 p-6 shadow-xs hover:border-brand-navy hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
              >
                <div className="flex flex-col gap-2.5">
                  <span className="text-xs font-bold text-brand-red">
                    {article.category}
                    <span className="mx-1.5 text-ink-muted" aria-hidden="true">·</span>
                    {article.readTime}
                  </span>
                  <h3 className="text-lg font-bold text-brand-navy leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <span className="text-xs sm:text-[13px] font-bold text-brand-navy inline-flex items-center gap-1.5">
                  <span>Read Story</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-brand-navy/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-surface-card text-ink-primary border border-outline-soft shadow-xl p-6 sm:p-8 flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-outline-soft/70 pb-4">
              <div className="flex flex-col gap-1.5">
                <p className="text-xs font-bold text-brand-red">
                  {activeArticle.category}
                  <span className="mx-1.5 text-ink-muted" aria-hidden="true">·</span>
                  {activeArticle.readTime}
                  <span className="mx-1.5 text-ink-muted" aria-hidden="true">·</span>
                  <span className="text-ink-muted font-medium">{activeArticle.published}</span>
                </p>
                <h3
                  id="blog-modal-title"
                  className="text-2xl sm:text-3xl font-bold text-brand-navy leading-tight text-balance"
                  style={{ fontFamily: 'var(--font-headline)' }}
                >
                  {activeArticle.title}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-ink-muted">
                  By {activeArticle.author}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setActiveArticle(null)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-low text-brand-navy hover:bg-surface-container transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-4 text-[15px] sm:text-base leading-relaxed text-ink-primary/90">
              {activeArticle.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="rounded-2xl bg-surface-container p-4 sm:p-5">
              <p className="text-xs font-bold text-brand-navy uppercase tracking-wide mb-1">
                Kitchen Note
              </p>
              <p className="text-sm text-ink-primary/90 leading-relaxed">
                {activeArticle.kitchenTip}
              </p>
            </div>

            {pairedDish && (
              <div className="border-t border-outline-soft/70 pt-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-ink-muted">Featured Dish</p>
                  <p className="text-base font-bold text-brand-navy">
                    {pairedDish.name}{' '}
                    <span
                      className="text-sm text-ink-muted font-bold tabular-nums"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {formatCurrency(pairedDish.price)}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onAddDish(pairedDish);
                    setActiveArticle(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-brand-gold text-brand-navy text-sm font-bold hover:bg-gold-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Add to Enquiry</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
