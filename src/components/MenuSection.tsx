import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, UtensilsCrossed } from 'lucide-react';
import {
  formatCurrency,
  MENU_CATEGORIES,
  MENU_DISHES,
  type MenuCategory,
  type MenuDish,
} from '../data/kitchenData';
import { DishIllustration } from './DishIllustration';

interface MenuSectionProps {
  selectedCategory: MenuCategory;
  onSelectCategory: (category: MenuCategory) => void;
  onAddDish: (dish: MenuDish) => void;
  enquiryCounts: Record<string, number>;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  onAddDish,
  enquiryCounts,
}) => {
  const [showAllInDefault, setShowAllInDefault] = useState(false);
  const [imageStage, setImageStage] = useState<Record<string, 'fallback' | 'broken'>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const visibleDishes = useMemo(() => {
    if (selectedCategory === 'All') {
      return showAllInDefault
        ? MENU_DISHES
        : MENU_DISHES.filter((dish) => dish.featuredOnDefault);
    }
    return MENU_DISHES.filter((dish) => dish.category === selectedCategory);
  }, [selectedCategory, showAllInDefault]);

  const handleAdd = (dish: MenuDish) => {
    onAddDish(dish);
    setJustAddedId(dish.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === dish.id ? null : curr));
    }, 900);
  };

  return (
    <section
      id="menu"
      className="bg-surface-low py-16 lg:py-20 border-y border-outline-soft/70 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-24">
          <div className="flex flex-col gap-2">
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-brand-navy leading-tight text-balance"
              style={{ fontFamily: 'var(--font-headline)' }}
            >
              Explore Our 10 Crave Categories
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Filter by category and tap any dish to add it directly to your email order enquiry.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Menu categories"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const label = category === 'All' ? 'All Cravings' : category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`inline-flex items-center px-4 py-2 rounded-full text-[13px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy ${
                    isActive
                      ? 'bg-brand-navy text-white border border-brand-navy'
                      : 'bg-surface-card text-brand-navy border border-outline-soft hover:bg-surface-container'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 pt-1">
            {selectedCategory === 'All' && (
              <button
                type="button"
                onClick={() => setShowAllInDefault((prev) => !prev)}
                className="text-sm font-semibold text-ink-muted hover:text-brand-navy transition-colors self-start cursor-pointer underline-offset-4 hover:underline"
              >
                {showAllInDefault
                  ? 'Show Featured 6 Dishes'
                  : `Show All ${MENU_DISHES.length} Dishes`}
              </button>
            )}

            <a
              href="#enquiry"
              className="text-sm sm:text-[15px] font-bold text-brand-navy hover:underline underline-offset-4 inline-flex items-center gap-1.5 self-start"
            >
              <span>View Enquiry List</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {visibleDishes.map((dish) => {
              const countInEnquiry = enquiryCounts[dish.id] || 0;
              const isJustAdded = justAddedId === dish.id;
              const stage = imageStage[dish.id];
              const activeSrc =
                stage === 'fallback' ? dish.fallbackImage : dish.image;
              const showPhoto = Boolean(activeSrc && stage !== 'broken');

              return (
                <article
                  key={dish.id}
                  className="h-full rounded-2xl bg-surface-card border border-outline-soft/80 overflow-hidden shadow-xs hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    {showPhoto ? (
                      <div className="w-full h-48 overflow-hidden bg-surface-container">
                        <img
                          src={activeSrc}
                          alt={dish.imageAlt || dish.name}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          onError={() =>
                            setImageStage((prev) => ({
                              ...prev,
                              [dish.id]:
                                prev[dish.id] !== 'fallback' && dish.fallbackImage
                                  ? 'fallback'
                                  : 'broken',
                            }))
                          }
                          className="w-full h-full object-cover block"
                        />
                      </div>
                    ) : dish.illustration ? (
                      <DishIllustration variant={dish.illustration} label={dish.name} />
                    ) : (
                      <div className="w-full h-48 bg-surface-container flex items-center justify-center">
                        <UtensilsCrossed className="w-10 h-10 text-brand-navy/40" aria-hidden="true" />
                      </div>
                    )}

                    <div className="p-5 sm:p-6 flex flex-col gap-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-lg font-bold text-brand-navy leading-snug">
                            {dish.name}
                          </h3>
                          <p className="text-xs font-medium text-ink-muted mt-0.5">
                            {dish.categoryLabel}
                          </p>
                        </div>
                        <span
                          className="text-sm font-bold text-brand-navy tabular-nums shrink-0 pt-0.5"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {formatCurrency(dish.price)}
                        </span>
                      </div>
                      <p className="text-sm sm:text-[15px] text-ink-primary/90 leading-relaxed">
                        {dish.description}
                      </p>
                    </div>
                  </div>

                  <footer className="px-5 sm:px-6 py-4 border-t border-outline-soft/60 flex items-center justify-between gap-3">
                    <span
                      className={`text-xs font-bold tracking-wide ${
                        dish.noteTone === 'red'
                          ? 'text-brand-red'
                          : dish.noteTone === 'gold'
                          ? 'text-[#7E5700]'
                          : 'text-ink-muted'
                      }`}
                    >
                      {dish.note}
                      {countInEnquiry > 0 && (
                        <span className="text-ink-muted font-medium">
                          {' '}· {countInEnquiry} selected
                        </span>
                      )}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleAdd(dish)}
                      className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-[13px] font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy ${
                        isJustAdded
                          ? 'bg-brand-gold text-brand-navy'
                          : 'bg-brand-navy text-white hover:bg-navy-hover'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : (
                        <span>Add to Enquiry</span>
                      )}
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>

          {selectedCategory !== 'All' && (
            <div className="flex items-center justify-between pt-2 text-sm text-ink-muted">
              <span>
                Showing {visibleDishes.length}{' '}
                {visibleDishes.length === 1 ? 'dish' : 'dishes'} in {selectedCategory}
              </span>
              <button
                type="button"
                onClick={() => onSelectCategory('All')}
                className="font-semibold text-brand-navy hover:underline underline-offset-4 cursor-pointer"
              >
                Reset filter
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
