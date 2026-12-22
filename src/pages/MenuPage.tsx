import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Mail,
  Menu,
  Plus,
  Search,
  Send,
  X,
} from 'lucide-react';
import { formatCurrency } from '../data/kitchenData';
import {
  MENU_CHAPTERS,
  MENU_CHAPTER_FILTER_LIST,
  MENU_PAGE_HERO_IMAGE,
  MENU_PAGE_LOGO_URL,
  MENU_TAG_FILTERS,
  type EditorialMenuDish,
  type MenuChapterCategory,
  type MenuDishTag,
  type PageRoute,
} from '../data/pagesData';
import { BrandEmblem } from '../components/BrandEmblem';
import { SlideReveal } from '../components/SlideReveal';
import { FaqSection } from '../components/FaqSection';
import { PAGE_SEO } from '../data/seoData';
import type { EnquiryItem } from '../components/EnquirySection';

interface MenuPageProps {
  totalItems: number;
  enquiryItems: EnquiryItem[];
  onAddItem: (id: string, name: string, price: number) => void;
  onOpenDrawer: () => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const FONT_DISPLAY = { fontFamily: 'var(--font-mag-display)' };

function renderTagBadge(dish: EditorialMenuDish) {
  const label = dish.tagBadge ?? dish.tag;
  if (dish.tagBadge) {
    return (
      <span className="font-mono text-xs text-mag-sand">{label}</span>
    );
  }
  if (dish.tag === 'Spicy') {
    return (
      <span className="px-3 py-1 rounded-full bg-mag-crimson text-white font-mono text-xs font-semibold">
        {label}
      </span>
    );
  }
  if (dish.tag === "Chef's Pick") {
    return (
      <span className="px-3 py-1 rounded-full bg-mag-gold/15 border border-mag-gold/40 text-mag-gold font-mono text-xs">
        {label}
      </span>
    );
  }
  return (
    <span className="px-3 py-1 rounded-full bg-mag-roast border border-mag-border text-mag-sand font-mono text-xs">
      {label}
    </span>
  );
}

export const MenuPage: React.FC<MenuPageProps> = ({
  totalItems,
  enquiryItems,
  onAddItem,
  onOpenDrawer,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'All' | MenuChapterCategory>('All');
  const [activeTag, setActiveTag] = useState<MenuDishTag>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleDishesByCategory = useMemo(() => {
    const map = new Map<MenuChapterCategory, EditorialMenuDish[]>();
    for (const ch of MENU_CHAPTERS) {
      const filtered = ch.dishes.filter((dish) => {
        const matchCat = activeCategory === 'All' || dish.category === activeCategory;
        const matchTag = activeTag === 'All' || dish.tag === activeTag;
        const hay = `${dish.name} ${dish.description} ${dish.category} ${dish.tag}`.toLowerCase();
        const matchSearch = !normalizedQuery || hay.includes(normalizedQuery);
        return matchCat && matchTag && matchSearch;
      });
      map.set(ch.category, filtered);
    }
    return map;
  }, [activeCategory, activeTag, normalizedQuery]);

  const anyVisible = useMemo(
    () => Array.from(visibleDishesByCategory.values()).some((list) => list.length > 0),
    [visibleDishesByCategory]
  );

  const subtotal = useMemo(
    () => enquiryItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [enquiryItems]
  );

  const handleAdd = (dish: EditorialMenuDish) => {
    onAddItem(dish.id, dish.name, dish.price);
    setJustAddedId(dish.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === dish.id ? null : curr));
    }, 900);
  };

  const chapter = (cat: MenuChapterCategory) =>
    MENU_CHAPTERS.find((c) => c.category === cat)!;

  const ch01 = chapter('Burgers');
  const ch02 = chapter('Sandwiches');
  const ch03 = chapter('Loaded Fries');
  const ch04 = chapter('Garlic Bread');
  const ch05 = chapter('Pizza');
  const ch06 = chapter('Pasta');
  const ch07 = chapter('Lasagna');
  const ch08 = chapter('Beverages');
  const ch09 = chapter('Tiramisu');
  const ch10 = chapter('Brownies');

  const d01 = visibleDishesByCategory.get('Burgers') ?? [];
  const d02 = visibleDishesByCategory.get('Sandwiches') ?? [];
  const d03 = visibleDishesByCategory.get('Loaded Fries') ?? [];
  const d04 = visibleDishesByCategory.get('Garlic Bread') ?? [];
  const d05 = visibleDishesByCategory.get('Pizza') ?? [];
  const d06 = visibleDishesByCategory.get('Pasta') ?? [];
  const d07 = visibleDishesByCategory.get('Lasagna') ?? [];
  const d08 = visibleDishesByCategory.get('Beverages') ?? [];
  const d09 = visibleDishesByCategory.get('Tiramisu') ?? [];
  const d10 = visibleDishesByCategory.get('Brownies') ?? [];

  const renderAddBtn = (dish: EditorialMenuDish, compact = false) => {
    const added = justAddedId === dish.id;
    return (
      <button
        type="button"
        onClick={() => handleAdd(dish)}
        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-semibold text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          added
            ? 'bg-mag-gold text-mag-obsidian'
            : 'bg-mag-ivory text-mag-obsidian hover:bg-mag-gold'
        }`}
      >
        {added ? (
          <>
            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Added</span>
          </>
        ) : compact ? (
          <span>Add to Enquiry +</span>
        ) : (
          <>
            <span>Add to Enquiry</span>
            <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </>
        )}
      </button>
    );
  };

  const navClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-mag-obsidian text-mag-ivory antialiased selection:bg-mag-gold selection:text-mag-obsidian">
      {/* Editorial Top Strip */}
      <div className="bg-mag-roast border-b border-mag-border py-2 px-6 text-center">
        <p className="font-mono text-xs tracking-widest uppercase text-mag-sand flex items-center justify-center gap-3 flex-wrap">
          <span className="inline-block w-2 h-2 rounded-full bg-mag-gold" aria-hidden="true" />
          <span>Issue No. 04 • Mon–Thu 11:00 AM – 11:30 PM · Fri–Sun 11:00 AM – 1:00 AM • Direct Email &amp; Catering Enquiries</span>
        </p>
      </div>

      {/* Masthead Header */}
      <header className="sticky top-0 z-40 bg-mag-obsidian/95 backdrop-blur-md border-b border-mag-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navClick('home')}
            className="flex items-center gap-3 shrink-0 text-left focus-visible:outline-2 focus-visible:outline-mag-gold rounded cursor-pointer"
          >
            {!logoError ? (
              <img
                src={MENU_PAGE_LOGO_URL}
                alt="The Crave Club Logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-11 w-auto object-contain"
              />
            ) : (
              <BrandEmblem className="w-10 h-10 shrink-0" inverted />
            )}
            <div className="hidden sm:flex flex-col">
              <span
                className="text-xl font-bold tracking-tight text-mag-ivory leading-none"
                style={FONT_DISPLAY}
              >
                The Crave Club
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-mag-gold mt-1">
                Culinary Journal
              </span>
            </div>
          </button>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-4 lg:gap-7">
            <button
              type="button"
              onClick={() => navClick('home')}
              className="text-sm font-medium text-mag-sand hover:text-mag-ivory transition-colors pb-1 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              aria-current="page"
              onClick={() => navClick('menu')}
              className="text-sm font-semibold text-mag-gold border-b border-mag-gold pb-1 cursor-pointer"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => navClick('offers')}
              className="text-sm font-medium text-mag-sand hover:text-mag-ivory transition-colors pb-1 cursor-pointer"
            >
              Offers &amp; Combos
            </button>
            <button
              type="button"
              onClick={() => navClick('about')}
              className="text-sm font-medium text-mag-sand hover:text-mag-ivory transition-colors pb-1 cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => navClick('blog')}
              className="text-sm font-medium text-mag-sand hover:text-mag-ivory transition-colors pb-1 cursor-pointer"
            >
              Blog
            </button>
            <button
              type="button"
              onClick={() => navClick('contact')}
              className="text-sm font-medium text-mag-sand hover:text-mag-ivory transition-colors pb-1 cursor-pointer"
            >
              Contact Us
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenDrawer}
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-mag-gold text-mag-obsidian text-sm font-bold hover:bg-mag-gold-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Order Enquiry</span>
              <span
                role="status"
                className="inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full bg-mag-obsidian text-mag-ivory font-mono text-xs font-bold tabular-nums"
              >
                {totalItems}
              </span>
            </button>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-mag-charcoal text-mag-ivory border border-mag-border cursor-pointer"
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
            className="md:hidden border-t border-mag-border bg-mag-roast px-6 py-4 flex flex-col gap-2"
          >
            <button type="button" onClick={() => navClick('home')} className="text-left text-sm text-mag-sand py-1.5 cursor-pointer">
              Home
            </button>
            <button type="button" onClick={() => navClick('menu')} className="text-left text-sm font-semibold text-mag-gold py-1.5 cursor-pointer">
              Menu
            </button>
            <button type="button" onClick={() => navClick('offers')} className="text-left text-sm text-mag-sand py-1.5 cursor-pointer">
              Offers &amp; Combos
            </button>
            <button type="button" onClick={() => navClick('about')} className="text-left text-sm text-mag-sand py-1.5 cursor-pointer">
              About Us
            </button>
            <button type="button" onClick={() => navClick('blog')} className="text-left text-sm text-mag-sand py-1.5 cursor-pointer">
              Blog
            </button>
            <button type="button" onClick={() => navClick('contact')} className="text-left text-sm text-mag-sand py-1.5 cursor-pointer">
              Contact Us
            </button>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1 overflow-x-clip">
        {/* FULL-BLEED MAGAZINE COVER HERO */}
        <section className="relative w-full min-h-[540px] lg:min-h-[640px] flex items-end overflow-hidden border-b border-mag-border">
          <img
            src={MENU_PAGE_HERO_IMAGE}
            alt="The Crave Club signature culinary feast spread with smash burgers, stone-baked pizza, loaded fries, and pasta"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-center contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-mag-obsidian via-mag-obsidian/70 to-mag-obsidian/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-mag-obsidian/90 via-mag-obsidian/45 to-transparent" />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="font-mono text-xs uppercase tracking-widest text-mag-gold">
                  The Tasting Issue
                </span>
                <span className="h-px w-10 bg-mag-gold/60" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-widest text-mag-sand">
                  10 Chapters • 20 Dishes
                </span>
              </div>
              <h1
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-mag-ivory leading-none tracking-tight"
                style={FONT_DISPLAY}
              >
                Ten Crave-Worthy{' '}
                <span className="italic font-medium text-mag-gold">Categories</span>, Cooked to Order.
              </h1>
              <p className="text-base sm:text-lg text-mag-sand max-w-2xl leading-relaxed">
                An editorial tasting guide to our cloud kitchen—from double-seared smash burgers and 48-hour fermented stone-baked pies to truffle-kissed pastas and dark chocolate desserts.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <a
                href="#chapters"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-mag-gold text-mag-obsidian text-sm font-bold hover:bg-mag-gold-hover transition-colors whitespace-nowrap"
              >
                <span>Read the Menu</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => navClick('offers')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-mag-ivory/30 bg-mag-obsidian/60 text-mag-ivory text-sm font-semibold hover:border-mag-gold hover:text-mag-gold transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Combo Editions</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* STICKY EDITORIAL FILTER & CHAPTER INDEX */}
        <section id="chapters" className="bg-mag-roast border-b border-mag-border scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col gap-5">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              <label className="relative flex items-center flex-1 max-w-md">
                <Search
                  className="w-4 h-4 text-mag-sand absolute left-4 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes, ingredients, or courses..."
                  aria-label="Search menu items"
                  className="w-full rounded-full border border-mag-border bg-mag-charcoal pl-11 pr-4 py-2.5 text-sm text-mag-ivory placeholder:text-mag-sand/70 focus:outline-none focus:border-mag-gold focus:ring-1 focus:ring-mag-gold"
                />
              </label>

              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Dietary and highlight filters"
              >
                {MENU_TAG_FILTERS.map((item) => {
                  const active = activeTag === item.tag;
                  return (
                    <button
                      key={item.tag}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveTag(item.tag)}
                      className={`px-4 py-2 rounded-full text-xs tracking-wide transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-mag-gold text-mag-obsidian font-bold'
                          : 'bg-mag-charcoal text-mag-ivory border border-mag-border hover:border-mag-gold font-semibold'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className="flex flex-wrap items-center gap-2 pt-2 border-t border-mag-border"
              role="group"
              aria-label="Menu chapters"
            >
              {MENU_CHAPTER_FILTER_LIST.map((item) => {
                const active = activeCategory === item.category;
                return (
                  <button
                    key={item.category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveCategory(item.category)}
                    className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-mag-ivory text-mag-obsidian font-bold'
                        : 'bg-mag-charcoal text-mag-sand border border-mag-border hover:text-mag-ivory hover:border-mag-gold'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {!anyVisible && (
          <section className="bg-mag-obsidian border-b border-mag-border py-20 px-6 text-center">
            <p className="text-2xl font-bold text-mag-ivory" style={FONT_DISPLAY}>
              No dishes match those filters.
            </p>
            <p className="text-sm text-mag-sand mt-2">
              Try clearing your search or switching back to all 10 chapters.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setActiveTag('All');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 rounded-full bg-mag-gold text-mag-obsidian text-sm font-bold hover:bg-mag-gold-hover transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </section>
        )}

        {/* CHAPTER 01: BURGERS — Full-Bleed Asymmetric Split Feature */}
        {d01.length > 0 && (
          <section className="border-b border-mag-border bg-mag-obsidian">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <SlideReveal
                direction="left"
                className="lg:col-span-7 relative min-h-[380px] lg:min-h-[560px] overflow-hidden"
              >
                <img
                  src={ch01.image}
                  alt={ch01.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mag-obsidian/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 lg:bottom-10 lg:left-10 pr-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-mag-gold text-mag-obsidian font-mono text-xs font-bold uppercase tracking-widest mb-2">
                    {ch01.captionBadge}
                  </span>
                  <p className="text-2xl sm:text-3xl italic text-mag-ivory" style={FONT_DISPLAY}>
                    {ch01.captionQuote}
                  </p>
                </div>
              </SlideReveal>

              <div className="lg:col-span-5 p-8 lg:p-14 flex flex-col justify-between gap-8 bg-mag-roast">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-mag-gold">
                    {ch01.label}
                  </span>
                  <h2 className="text-4xl lg:text-5xl font-bold text-mag-ivory mt-2" style={FONT_DISPLAY}>
                    {ch01.title}
                  </h2>
                </div>

                <div className="flex flex-col divide-y divide-mag-border">
                  {d01.map((dish) => (
                    <article key={dish.id} className="py-6 first:pt-0 last:pb-0 flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-2xl font-bold text-mag-ivory" style={FONT_DISPLAY}>
                          {dish.name}
                        </h3>
                        <span className="font-mono text-base font-bold text-mag-gold tabular-nums shrink-0">
                          {formatCurrency(dish.price)}
                        </span>
                      </div>
                      <p className="text-sm text-mag-sand leading-relaxed">{dish.description}</p>
                      <div className="flex items-center justify-between pt-1">
                        {renderTagBadge(dish)}
                        {renderAddBtn(dish)}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CHAPTER 02: SANDWICHES — Reversed Editorial Spread */}
        {d02.length > 0 && (
          <section className="border-b border-mag-border bg-mag-obsidian">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 order-2 lg:order-1 p-8 lg:p-14 flex flex-col justify-between gap-8 bg-mag-obsidian">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-mag-gold">
                    {ch02.label}
                  </span>
                  <h2 className="text-4xl lg:text-5xl font-bold text-mag-ivory mt-2" style={FONT_DISPLAY}>
                    {ch02.title}
                  </h2>
                  {ch02.quote && (
                    <blockquote
                      className="mt-4 pl-4 border-l-2 border-mag-gold italic text-lg text-mag-sand"
                      style={FONT_DISPLAY}
                    >
                      {ch02.quote}
                    </blockquote>
                  )}
                </div>

                <div className="flex flex-col divide-y divide-mag-border">
                  {d02.map((dish) => (
                    <article key={dish.id} className="py-6 first:pt-0 last:pb-0 flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-2xl font-bold text-mag-ivory" style={FONT_DISPLAY}>
                          {dish.name}
                        </h3>
                        <span className="font-mono text-base font-bold text-mag-gold tabular-nums shrink-0">
                          {formatCurrency(dish.price)}
                        </span>
                      </div>
                      <p className="text-sm text-mag-sand leading-relaxed">{dish.description}</p>
                      <div className="flex items-center justify-between pt-1">
                        {renderTagBadge(dish)}
                        {renderAddBtn(dish)}
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <SlideReveal
                direction="right"
                className="lg:col-span-7 order-1 lg:order-2 relative min-h-[380px] lg:min-h-[560px] overflow-hidden"
              >
                <img
                  src={ch02.image}
                  alt={ch02.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mag-obsidian/70 via-transparent to-transparent" />
              </SlideReveal>
            </div>
          </section>
        )}

        {/* CHAPTERS 03 & 04: LOADED FRIES + GARLIC BREAD — Full-Bleed Diptych */}
        {(d03.length > 0 || d04.length > 0) && (
          <section className="border-b border-mag-border bg-mag-roast">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-10">
              {d03.length > 0 && (
                <div className="flex flex-col gap-6">
                  <SlideReveal
                    direction="left"
                    className="relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-mag-border"
                  >
                    <img
                      src={ch03.image}
                      alt={ch03.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-mag-obsidian via-mag-obsidian/80 to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6">
                      <span className="font-mono text-xs uppercase tracking-widest text-mag-gold">
                        {ch03.label}
                      </span>
                      <h2 className="text-3xl sm:text-4xl font-bold text-mag-ivory" style={FONT_DISPLAY}>
                        {ch03.title}
                      </h2>
                    </div>
                  </SlideReveal>
                  <div className="flex flex-col divide-y divide-mag-border bg-mag-charcoal rounded-2xl p-6 border border-mag-border">
                    {d03.map((dish) => (
                      <article key={dish.id} className="py-5 first:pt-0 last:pb-0 flex flex-col gap-2.5">
                        <div className="flex items-center justify-between gap-4">
                          <h3 className="text-2xl font-bold text-mag-ivory" style={FONT_DISPLAY}>
                            {dish.name}
                          </h3>
                          <span className="font-mono text-base font-bold text-mag-gold tabular-nums shrink-0">
                            {formatCurrency(dish.price)}
                          </span>
                        </div>
                        <p className="text-sm text-mag-sand">{dish.description}</p>
                        <div className="flex items-center justify-between pt-1">
                          {renderTagBadge(dish)}
                          {renderAddBtn(dish, true)}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {d04.length > 0 && (
                <div className="flex flex-col gap-6">
                  <SlideReveal
                    direction="right"
                    delayMs={120}
                    className="relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-mag-border"
                  >
                    <img
                      src={ch04.image}
                      alt={ch04.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-mag-obsidian via-mag-obsidian/80 to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6">
                      <span className="font-mono text-xs uppercase tracking-widest text-mag-gold">
                        {ch04.label}
                      </span>
                      <h2 className="text-3xl sm:text-4xl font-bold text-mag-ivory" style={FONT_DISPLAY}>
                        {ch04.title}
                      </h2>
                    </div>
                  </SlideReveal>
                  <div className="flex flex-col divide-y divide-mag-border bg-mag-charcoal rounded-2xl p-6 border border-mag-border">
                    {d04.map((dish) => (
                      <article key={dish.id} className="py-5 first:pt-0 last:pb-0 flex flex-col gap-2.5">
                        <div className="flex items-center justify-between gap-4">
                          <h3 className="text-2xl font-bold text-mag-ivory" style={FONT_DISPLAY}>
                            {dish.name}
                          </h3>
                          <span className="font-mono text-base font-bold text-mag-gold tabular-nums shrink-0">
                            {formatCurrency(dish.price)}
                          </span>
                        </div>
                        <p className="text-sm text-mag-sand">{dish.description}</p>
                        <div className="flex items-center justify-between pt-1">
                          {renderTagBadge(dish)}
                          {renderAddBtn(dish, true)}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* CHAPTER 05: PIZZA — Full-Bleed Cinema Centerpiece */}
        {d05.length > 0 && (
          <section className="border-b border-mag-border bg-mag-obsidian">
            <SlideReveal
              direction="up"
              className="relative w-full h-[380px] sm:h-[460px] overflow-hidden"
            >
              <img
                src={ch05.image}
                alt={ch05.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-mag-obsidian via-mag-obsidian/80 to-transparent" />
              <div className="absolute bottom-8 left-0 right-0 max-w-7xl mx-auto px-6 lg:px-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-mag-gold">
                    {ch05.label}
                  </span>
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-mag-ivory mt-1" style={FONT_DISPLAY}>
                    {ch05.title}
                  </h2>
                </div>
                <p className="italic text-xl text-mag-sand max-w-sm" style={FONT_DISPLAY}>
                  {ch05.quote}
                </p>
              </div>
            </SlideReveal>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
              {d05.map((dish) => (
                <article
                  key={dish.id}
                  className="p-6 rounded-2xl bg-mag-roast border border-mag-border flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-2xl font-bold text-mag-ivory" style={FONT_DISPLAY}>
                        {dish.name}
                      </h3>
                      <span className="font-mono text-base font-bold text-mag-gold tabular-nums shrink-0">
                        {formatCurrency(dish.price)}
                      </span>
                    </div>
                    <p className="text-sm text-mag-sand leading-relaxed">{dish.description}</p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-mag-border">
                    {renderTagBadge(dish)}
                    {renderAddBtn(dish, true)}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* CHAPTERS 06 & 07: PASTA & LASAGNA — Editorial Tasting Columns */}
        {(d06.length > 0 || d07.length > 0) && (
          <section className="border-b border-mag-border bg-mag-roast">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 lg:py-20 flex flex-col gap-16">
              {d06.length > 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <SlideReveal
                    direction="left"
                    className="lg:col-span-6 relative h-80 lg:h-96 rounded-2xl overflow-hidden border border-mag-border"
                  >
                    <img
                      src={ch06.image}
                      alt={ch06.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </SlideReveal>
                  <div className="lg:col-span-6 flex flex-col gap-6">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-widest text-mag-gold">
                        {ch06.label}
                      </span>
                      <h2 className="text-4xl font-bold text-mag-ivory mt-1" style={FONT_DISPLAY}>
                        {ch06.title}
                      </h2>
                    </div>
                    <div className="flex flex-col divide-y divide-mag-border">
                      {d06.map((dish) => (
                        <article key={dish.id} className="py-5 first:pt-0 last:pb-0 flex flex-col gap-2.5">
                          <div className="flex items-center justify-between gap-4">
                            <h3 className="text-2xl font-bold text-mag-ivory" style={FONT_DISPLAY}>
                              {dish.name}
                            </h3>
                            <span className="font-mono text-base font-bold text-mag-gold tabular-nums shrink-0">
                              {formatCurrency(dish.price)}
                            </span>
                          </div>
                          <p className="text-sm text-mag-sand">{dish.description}</p>
                          <div className="flex items-center justify-between pt-1">
                            {renderTagBadge(dish)}
                            {renderAddBtn(dish, true)}
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {d07.length > 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col gap-6">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-widest text-mag-gold">
                        {ch07.label}
                      </span>
                      <h2 className="text-4xl font-bold text-mag-ivory mt-1" style={FONT_DISPLAY}>
                        {ch07.title}
                      </h2>
                    </div>
                    <div className="flex flex-col divide-y divide-mag-border">
                      {d07.map((dish) => (
                        <article key={dish.id} className="py-5 first:pt-0 last:pb-0 flex flex-col gap-2.5">
                          <div className="flex items-center justify-between gap-4">
                            <h3 className="text-2xl font-bold text-mag-ivory" style={FONT_DISPLAY}>
                              {dish.name}
                            </h3>
                            <span className="font-mono text-base font-bold text-mag-gold tabular-nums shrink-0">
                              {formatCurrency(dish.price)}
                            </span>
                          </div>
                          <p className="text-sm text-mag-sand">{dish.description}</p>
                          <div className="flex items-center justify-between pt-1">
                            {renderTagBadge(dish)}
                            {renderAddBtn(dish, true)}
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                  <SlideReveal
                    direction="right"
                    className="lg:col-span-6 order-1 lg:order-2 relative h-80 lg:h-96 rounded-2xl overflow-hidden border border-mag-border"
                  >
                    <img
                      src={ch07.image}
                      alt={ch07.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </SlideReveal>
                </div>
              )}
            </div>
          </section>
        )}

        {/* CHAPTER 08: BEVERAGES — Tasting Flight Bar */}
        {d08.length > 0 && (
          <section className="border-b border-mag-border bg-mag-obsidian">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <SlideReveal
                direction="left"
                className="lg:col-span-4 relative h-72 rounded-2xl overflow-hidden border border-mag-border"
              >
                <img
                  src={ch08.image}
                  alt={ch08.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </SlideReveal>
              <div className="lg:col-span-8 flex flex-col gap-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-mag-gold">
                    {ch08.label}
                  </span>
                  <h2 className="text-4xl font-bold text-mag-ivory mt-1" style={FONT_DISPLAY}>
                    {ch08.title}
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {d08.map((dish) => (
                    <article
                      key={dish.id}
                      className="p-6 rounded-2xl bg-mag-roast border border-mag-border flex flex-col justify-between gap-4"
                    >
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-4">
                          <h3 className="text-2xl font-bold text-mag-ivory" style={FONT_DISPLAY}>
                            {dish.name}
                          </h3>
                          <span className="font-mono text-base font-bold text-mag-gold tabular-nums shrink-0">
                            {formatCurrency(dish.price)}
                          </span>
                        </div>
                        <p className="text-sm text-mag-sand">{dish.description}</p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-mag-border">
                        {renderTagBadge(dish)}
                        {renderAddBtn(dish, true)}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CHAPTERS 09 & 10: TIRAMISU & BROWNIES — The Sweet Finale */}
        {(d09.length > 0 || d10.length > 0) && (
          <section className="border-b border-mag-border bg-mag-roast">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 lg:py-20 flex flex-col gap-10">
              <div className="text-center max-w-2xl mx-auto">
                <span className="font-mono text-xs uppercase tracking-widest text-mag-gold">
                  Chapters 09 &amp; 10 / The Sweet Finale
                </span>
                <h2 className="text-4xl sm:text-5xl font-bold text-mag-ivory mt-2" style={FONT_DISPLAY}>
                  Espresso, Mascarpone &amp;{' '}
                  <span className="italic text-mag-gold">Dark Cacao</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {d09.length > 0 && (
                  <div className="flex flex-col gap-6">
                    <SlideReveal
                      direction="left"
                      className="relative h-72 rounded-2xl overflow-hidden border border-mag-border"
                    >
                      <img
                        src={ch09.image}
                        alt={ch09.imageAlt}
                        referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-mag-obsidian via-mag-obsidian/80 to-transparent" />
                      <div className="absolute bottom-5 left-6">
                        <span className="font-mono text-xs uppercase tracking-widest text-mag-gold">
                          {ch09.label}
                        </span>
                        <h3 className="text-3xl font-bold text-mag-ivory" style={FONT_DISPLAY}>
                          {ch09.title}
                        </h3>
                      </div>
                    </SlideReveal>
                    <div className="flex flex-col divide-y divide-mag-border bg-mag-charcoal rounded-2xl p-6 border border-mag-border">
                      {d09.map((dish) => (
                        <article key={dish.id} className="py-5 first:pt-0 last:pb-0 flex flex-col gap-2.5">
                          <div className="flex items-center justify-between gap-4">
                            <h4 className="text-2xl font-bold text-mag-ivory" style={FONT_DISPLAY}>
                              {dish.name}
                            </h4>
                            <span className="font-mono text-base font-bold text-mag-gold tabular-nums shrink-0">
                              {formatCurrency(dish.price)}
                            </span>
                          </div>
                          <p className="text-sm text-mag-sand">{dish.description}</p>
                          <div className="flex items-center justify-between pt-1">
                            {renderTagBadge(dish)}
                            {renderAddBtn(dish, true)}
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {d10.length > 0 && (
                  <div className="flex flex-col gap-6">
                    <SlideReveal
                      direction="right"
                      delayMs={120}
                      className="relative h-72 rounded-2xl overflow-hidden border border-mag-border"
                    >
                      <img
                        src={ch10.image}
                        alt={ch10.imageAlt}
                        referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-mag-obsidian via-mag-obsidian/80 to-transparent" />
                      <div className="absolute bottom-5 left-6">
                        <span className="font-mono text-xs uppercase tracking-widest text-mag-gold">
                          {ch10.label}
                        </span>
                        <h3 className="text-3xl font-bold text-mag-ivory" style={FONT_DISPLAY}>
                          {ch10.title}
                        </h3>
                      </div>
                    </SlideReveal>
                    <div className="flex flex-col divide-y divide-mag-border bg-mag-charcoal rounded-2xl p-6 border border-mag-border">
                      {d10.map((dish) => (
                        <article key={dish.id} className="py-5 first:pt-0 last:pb-0 flex flex-col gap-2.5">
                          <div className="flex items-center justify-between gap-4">
                            <h4 className="text-2xl font-bold text-mag-ivory" style={FONT_DISPLAY}>
                              {dish.name}
                            </h4>
                            <span className="font-mono text-base font-bold text-mag-gold tabular-nums shrink-0">
                              {formatCurrency(dish.price)}
                            </span>
                          </div>
                          <p className="text-sm text-mag-sand">{dish.description}</p>
                          <div className="flex items-center justify-between pt-1">
                            {renderTagBadge(dish)}
                            {renderAddBtn(dish, true)}
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* CURATED ENQUIRY LEDGER */}
        <section id="enquiry-ledger" className="bg-mag-obsidian py-14 lg:py-16 border-b border-mag-border scroll-mt-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-12">
            <div className="rounded-2xl bg-mag-charcoal border border-mag-gold/40 p-8 lg:p-10 flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-mag-border pb-5">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-mag-gold">
                    Order Desk
                  </span>
                  <h2 className="text-3xl font-bold text-mag-ivory mt-1" style={FONT_DISPLAY}>
                    Your Enquiry List
                  </h2>
                </div>
                <div className="text-left sm:text-right">
                  <span className="font-mono text-xs uppercase tracking-widest text-mag-sand block">
                    Estimated Total
                  </span>
                  <span className="font-mono text-2xl font-bold text-mag-gold tabular-nums">
                    {formatCurrency(subtotal)}
                  </span>
                </div>
              </div>

              {enquiryItems.length > 0 ? (
                <ul className="flex flex-col divide-y divide-mag-border text-sm text-mag-ivory">
                  {enquiryItems.map((item) => (
                    <li key={item.id} className="py-2.5 flex items-center justify-between gap-4">
                      <span>
                        {item.quantity > 1 ? `${item.quantity}x ` : ''}
                        {item.name}
                      </span>
                      <span className="font-mono text-mag-gold tabular-nums">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-mag-sand py-2">
                  Your enquiry list is empty. Tap any dish above to add it here.
                </p>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <p className="text-xs text-mag-sand">
                  Send your curated list directly to our kitchen at{' '}
                  <span className="text-mag-ivory font-semibold">craveclub.lowerparel@gmail.com</span>.
                </p>
                <button
                  type="button"
                  onClick={() => navClick('home', 'enquiry')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-mag-gold text-mag-obsidian text-sm font-bold hover:bg-mag-gold-hover transition-colors shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Email Order Enquiry</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <FaqSection
          heading="Menu & Dietary Questions"
          subtitle="Common questions about vegetarian dishes, spice levels, and fresh-to-order preparation."
          items={PAGE_SEO.menu.faqs}
          relatedLinks={PAGE_SEO.menu.relatedLinks}
          onNavigate={navClick}
          variant="navy"
          displayFontVar="var(--font-mag-display)"
        />
      </main>

      {/* Editorial Footer */}
      <footer className="bg-mag-roast text-mag-ivory">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              {!logoError ? (
                <img
                  src={MENU_PAGE_LOGO_URL}
                  alt="The Crave Club cloud kitchen logo"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setLogoError(true)}
                  className="h-10 w-auto object-contain"
                />
              ) : (
                <BrandEmblem className="w-10 h-10 shrink-0" inverted />
              )}
              <span className="text-xl font-bold text-mag-ivory" style={FONT_DISPLAY}>
                The Crave Club
              </span>
            </div>
            <p className="text-sm text-mag-sand max-w-sm">
              Good Food. Great Mood. Cloud kitchen serving fresh burgers, pizza, pasta, loaded fries, and house desserts.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-widest text-mag-gold">Pages</p>
            <div className="grid grid-cols-2 gap-2 text-sm text-mag-sand">
              <a href="/" onClick={(e) => { e.preventDefault(); navClick('home'); }} className="text-left hover:text-mag-gold">
                Home
              </a>
              <a href="/menu" onClick={(e) => { e.preventDefault(); navClick('menu'); }} className="text-left hover:text-mag-gold">
                Menu
              </a>
              <a href="/offers-and-combos" onClick={(e) => { e.preventDefault(); navClick('offers'); }} className="text-left hover:text-mag-gold">
                Offers &amp; Combos
              </a>
              <a href="/about-us" onClick={(e) => { e.preventDefault(); navClick('about'); }} className="text-left hover:text-mag-gold">
                About Us
              </a>
              <a href="/blog" onClick={(e) => { e.preventDefault(); navClick('blog'); }} className="text-left hover:text-mag-gold">
                Blog
              </a>
              <a href="/contact-us" onClick={(e) => { e.preventDefault(); navClick('contact'); }} className="text-left hover:text-mag-gold">
                Contact Us
              </a>
            </div>
          </div>
          <div className="md:col-span-3 flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-widest text-mag-gold">
              Order Enquiries
            </p>
            <a
              href="mailto:craveclub.lowerparel@gmail.com"
              className="text-sm text-mag-ivory hover:text-mag-gold break-all"
            >
              craveclub.lowerparel@gmail.com
            </a>
            <p className="text-xs text-mag-sand leading-relaxed">
              Bay 22, Kamala Mills Compound, Lower Parel, Mumbai 400013
            </p>
            <p className="font-mono text-xs text-mag-sand">© 2026 The Crave Club</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
