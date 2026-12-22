import React, { useMemo, useState } from 'react';
import { ArrowDown, Check, Mail, Menu, Send, X } from 'lucide-react';
import { formatCurrency } from '../data/kitchenData';
import {
  OFFERS_COMBOS,
  OFFERS_PAGE_HERO_IMAGE,
  OFFERS_PAGE_LOGO_URL,
  PROMO_CODES,
  WEEKEND_DROP_OFFER,
  type OffersComboItem,
  type PageRoute,
} from '../data/pagesData';
import { BrandEmblem } from '../components/BrandEmblem';
import { FaqSection } from '../components/FaqSection';
import { PAGE_SEO } from '../data/seoData';
import type { EnquiryItem } from '../components/EnquirySection';

interface OffersPageProps {
  totalItems: number;
  enquiryItems: EnquiryItem[];
  onAddItem: (id: string, name: string, price: number) => void;
  onOpenDrawer: () => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onShowToast: (message: string) => void;
}

type OccasionFilter = 'All' | 'Solo' | 'For Two' | 'Family' | 'Party';

const OCCASION_CHIPS: Array<{ value: OccasionFilter; label: string }> = [
  { value: 'All', label: 'All Bundles' },
  { value: 'Solo', label: 'Solo' },
  { value: 'For Two', label: 'For Two' },
  { value: 'Family', label: 'Family' },
  { value: 'Party', label: 'Office & Party' },
];

const FONT_DISPLAY = { fontFamily: 'var(--font-offers-display)' };
const FONT_BODY = { fontFamily: 'var(--font-offers-body)' };

export const OffersPage: React.FC<OffersPageProps> = ({
  totalItems,
  enquiryItems,
  onAddItem,
  onOpenDrawer,
  onNavigate,
  onShowToast,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [occasion, setOccasion] = useState<OccasionFilter>('All');
  const [claimedId, setClaimedId] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const isVisible = (combo: OffersComboItem) =>
    occasion === 'All' || combo.occasion === occasion;

  const [craveBox, italianNight, middayMelt, pastaDuo, sweetFinale, officeSpread] =
    OFFERS_COMBOS;

  const subtotal = useMemo(
    () => enquiryItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [enquiryItems]
  );

  const handleClaim = (combo: OffersComboItem) => {
    onAddItem(combo.id, combo.name, combo.price);
    setClaimedId(combo.id);
    window.setTimeout(() => {
      setClaimedId((curr) => (curr === combo.id ? null : curr));
    }, 1000);
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      onShowToast(`Copied promo code ${code}`);
      window.setTimeout(() => {
        setCopiedCode((curr) => (curr === code ? null : curr));
      }, 1500);
    } catch {
      onShowToast(`Use code ${code} in your email enquiry`);
    }
  };

  const navClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  const renderClaimButton = (combo: OffersComboItem, extraClasses = 'w-full') => {
    const claimed = claimedId === combo.id;
    return (
      <button
        type="button"
        onClick={() => handleClaim(combo)}
        className={`${extraClasses} inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-bold text-[13px] transition-colors duration-150 cursor-pointer whitespace-nowrap ${
          claimed
            ? 'bg-brand-navy text-white'
            : 'bg-brand-gold text-brand-navy hover:bg-gold-hover'
        }`}
      >
        {claimed ? (
          <>
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Added to Enquiry</span>
          </>
        ) : (
          <span>Claim Combo in Enquiry</span>
        )}
      </button>
    );
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-brand-cream text-ink-primary antialiased"
      style={FONT_BODY}
    >
      {/* Top Status Strip */}
      <div className="bg-brand-navy text-brand-cream py-2 px-6 text-center">
        <p className="text-sm flex items-center justify-center gap-2 flex-wrap">
          <span
            role="status"
            aria-label="Kitchen Open"
            className="inline-block w-2.5 h-2.5 rounded-full bg-brand-gold"
          />
          <span>Mon–Thu 11:00 AM – 11:30 PM · Fri–Sun 11:00 AM – 1:00 AM • Save Up to 25% on Curated Meal Bundles</span>
        </p>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 bg-brand-cream border-b border-outline-soft">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navClick('home')}
            className="flex items-center gap-2 shrink-0 text-left focus-visible:outline-2 focus-visible:outline-brand-navy rounded cursor-pointer"
          >
            {!logoError ? (
              <img
                src={OFFERS_PAGE_LOGO_URL}
                alt="The Crave Club Logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-12 w-auto object-contain"
              />
            ) : (
              <BrandEmblem className="w-10 h-10 shrink-0" />
            )}
            <div className="hidden sm:flex flex-col">
              <span
                className="text-xl font-bold text-brand-navy leading-none"
                style={FONT_DISPLAY}
              >
                The Crave Club
              </span>
              <span className="text-xs font-semibold text-ink-muted">Cloud Kitchen</span>
            </div>
          </button>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-4 lg:gap-6">
            <button
              type="button"
              onClick={() => navClick('home')}
              className="text-[15px] font-bold text-ink-muted hover:text-brand-navy transition-colors pb-1 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navClick('menu')}
              className="text-[15px] font-bold text-ink-muted hover:text-brand-navy transition-colors pb-1 cursor-pointer"
            >
              Menu
            </button>
            <button
              type="button"
              aria-current="page"
              onClick={() => navClick('offers')}
              className="text-[15px] font-bold text-brand-navy border-b-2 border-brand-gold pb-1 cursor-pointer"
            >
              Offers &amp; Combos
            </button>
            <button
              type="button"
              onClick={() => navClick('about')}
              className="text-[15px] font-bold text-ink-muted hover:text-brand-navy transition-colors pb-1 cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => navClick('blog')}
              className="text-[15px] font-bold text-ink-muted hover:text-brand-navy transition-colors pb-1 cursor-pointer"
            >
              Blog
            </button>
            <button
              type="button"
              onClick={() => navClick('contact')}
              className="text-[15px] font-bold text-ink-muted hover:text-brand-navy transition-colors pb-1 cursor-pointer"
            >
              Contact Us
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenDrawer}
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 rounded-full bg-brand-gold text-brand-navy font-bold shadow-sm hover:bg-gold-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="text-[15px]">Order Enquiry</span>
              <span
                role="status"
                className="inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full bg-brand-red-bright text-white text-xs font-semibold tabular-nums"
              >
                {totalItems}
              </span>
            </button>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-low text-brand-navy border border-outline-soft cursor-pointer"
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
            className="md:hidden border-t border-outline-soft bg-surface-card px-6 py-4 flex flex-col gap-2"
          >
            <button type="button" onClick={() => navClick('home')} className="text-left text-[15px] font-bold text-ink-muted py-1.5 cursor-pointer">
              Home
            </button>
            <button type="button" onClick={() => navClick('menu')} className="text-left text-[15px] font-bold text-ink-muted py-1.5 cursor-pointer">
              Menu
            </button>
            <button type="button" onClick={() => navClick('offers')} className="text-left text-[15px] font-bold text-brand-navy py-1.5 cursor-pointer">
              Offers &amp; Combos
            </button>
            <button type="button" onClick={() => navClick('about')} className="text-left text-[15px] font-bold text-ink-muted py-1.5 cursor-pointer">
              About Us
            </button>
            <button type="button" onClick={() => navClick('blog')} className="text-left text-[15px] font-bold text-ink-muted py-1.5 cursor-pointer">
              Blog
            </button>
            <button type="button" onClick={() => navClick('contact')} className="text-left text-[15px] font-bold text-ink-muted py-1.5 cursor-pointer">
              Contact Us
            </button>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Centered Masthead Hero + Wide Panoramic Banner */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pt-8 pb-6">
          <div className="rounded-3xl bg-brand-navy text-brand-cream p-8 lg:p-12 flex flex-col items-center text-center gap-4">
            <span
              role="status"
              className="inline-flex items-center px-3 py-1 rounded-full bg-brand-red-bright text-white text-xs font-semibold"
            >
              Limited-Time Bundles • Up to 25% Off
            </span>
            <h1
              className="text-[28px] leading-[34px] lg:text-[44px] lg:leading-[50px] font-bold tracking-[-0.4px] text-brand-cream text-balance max-w-2xl"
              style={FONT_DISPLAY}
            >
              Offers &amp; Combos Built to Share.
            </h1>
            <p className="text-lg text-brand-cream/90 max-w-2xl leading-relaxed">
              Bundle our smash burgers, stone-baked pizzas, loaded fries, craft beverages, and house desserts for solo lunches, date nights, or office feasts.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
              <a
                href="#combos-grid"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-brand-gold text-brand-navy font-bold text-[15px] shadow-sm hover:bg-gold-hover transition-colors whitespace-nowrap"
              >
                <span>Browse Combo Deals</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => navClick('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-brand-cream text-brand-cream font-bold text-[15px] hover:bg-offers-dark-container transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Custom Party Quote</span>
              </button>
            </div>
            <div className="w-full pt-4">
              <img
                src={OFFERS_PAGE_HERO_IMAGE}
                alt="The Crave Club combo meal spread featuring burgers, pizzas, loaded fries, and desserts"
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full h-64 sm:h-80 object-cover rounded-3xl border border-outline-strong"
              />
            </div>
          </div>
        </section>

        {/* Active Promo Codes Strip */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROMO_CODES.map((promo) => {
              const isCopied = copiedCode === promo.code;
              return (
                <div
                  key={promo.code}
                  className="rounded-2xl bg-surface-low border border-outline-soft p-6 flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-xs font-semibold text-offers-tertiary uppercase tracking-wide block">
                      {promo.kicker}
                    </span>
                    <p className="text-base font-bold text-brand-navy">{promo.title}</p>
                    <p className="text-sm text-ink-muted">{promo.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(promo.code)}
                    title={`Click to copy ${promo.code}`}
                    className="px-3 py-1.5 rounded-[14px] bg-brand-navy text-brand-gold text-sm shrink-0 cursor-pointer hover:bg-navy-hover transition-colors"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {isCopied ? 'COPIED' : promo.code}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Asymmetrical Editorial Combo Showcase */}
        <section
          id="combos-grid"
          className="max-w-7xl mx-auto px-6 lg:px-8 pb-16 flex flex-col gap-8 scroll-mt-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-soft pb-6">
            <div className="flex flex-col gap-1">
              <span className="text-[13px] font-semibold text-offers-tertiary uppercase tracking-wide">
                Handpicked Meal Bundles
              </span>
              <h2
                className="text-2xl lg:text-4xl font-semibold text-brand-navy tracking-tight"
                style={FONT_DISPLAY}
              >
                Curated Crave Boxes
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter combos by occasion"
            >
              {OCCASION_CHIPS.map((chip) => {
                const active = occasion === chip.value;
                return (
                  <button
                    key={chip.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setOccasion(chip.value)}
                    className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-brand-navy text-white'
                        : 'bg-surface-card text-brand-navy border border-outline-soft hover:bg-surface-container'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* 1. Feature Editorial Spread (7 cols) — Overlapping Dark Plaque */}
            {isVisible(craveBox) && (
              <article className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 items-center">
                <div className="md:col-span-7 relative">
                  <img
                    src={craveBox.image}
                    alt={craveBox.imageAlt}
                    referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                    className="w-full h-72 sm:h-80 lg:h-[400px] object-cover rounded-3xl shadow-md border border-outline-soft"
                  />
                  {craveBox.badge && (
                    <span
                      role="status"
                      className="absolute top-4 left-4 inline-flex items-center px-3.5 py-1.5 rounded-full bg-brand-red-bright text-white text-xs font-semibold shadow-sm"
                    >
                      {craveBox.badge}
                    </span>
                  )}
                </div>
                <div className="md:col-span-5 md:-ml-16 -mt-10 md:mt-0 mx-2 md:mx-0 relative z-10 rounded-3xl bg-brand-navy text-brand-cream p-6 shadow-lg flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-brand-gold uppercase">
                        {craveBox.occasionLabel}
                      </span>
                      <span
                        className="text-sm text-brand-gold tabular-nums"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {formatCurrency(craveBox.price)}
                      </span>
                    </div>
                    <h3
                      className="text-[28px] leading-[34px] font-semibold text-brand-cream text-balance"
                      style={FONT_DISPLAY}
                    >
                      {craveBox.name}
                    </h3>
                    <p className="text-sm text-brand-cream/90 leading-relaxed">
                      {craveBox.description}
                    </p>
                  </div>
                  {renderClaimButton(craveBox)}
                </div>
              </article>
            )}

            {/* 2. Tall Editorial Card (5 cols) — Overlapping Inset Card */}
            {isVisible(italianNight) && (
              <article className="lg:col-span-5 rounded-3xl bg-surface-low border border-outline-soft p-4 flex flex-col">
                <div className="relative">
                  <img
                    src={italianNight.image}
                    alt={italianNight.imageAlt}
                    referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                    className="w-full h-60 sm:h-64 object-cover rounded-2xl"
                  />
                  {italianNight.badge && (
                    <span
                      role="status"
                      className="absolute top-3 right-3 inline-flex items-center px-3 py-1 rounded-full bg-brand-gold text-brand-navy text-xs font-semibold shadow-sm"
                    >
                      {italianNight.badge}
                    </span>
                  )}
                </div>
                <div className="relative z-10 -mt-12 mx-2 rounded-3xl bg-surface-card border border-outline-soft p-6 shadow-sm flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-offers-tertiary uppercase">
                      {italianNight.occasionLabel}
                    </span>
                    <span
                      className="text-sm text-brand-navy tabular-nums"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {formatCurrency(italianNight.price)}
                    </span>
                  </div>
                  <h3
                    className="text-[22px] leading-[28px] font-semibold text-brand-navy text-balance"
                    style={FONT_DISPLAY}
                  >
                    {italianNight.name}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {italianNight.description}
                  </p>
                  <div className="pt-1">{renderClaimButton(italianNight)}</div>
                </div>
              </article>
            )}

            {/* 3. Elevated Break-Out Image Card (4 cols) */}
            {isVisible(middayMelt) && (
              <article className="lg:col-span-4 pt-6 lg:pt-8">
                <div className="rounded-3xl bg-surface-card border border-outline-soft px-6 pb-6 pt-0 shadow-sm flex flex-col gap-4">
                  <div className="-mt-6 relative">
                    <img
                      src={middayMelt.image}
                      alt={middayMelt.imageAlt}
                      referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                      className="w-full h-52 object-cover rounded-3xl shadow-md border border-outline-soft"
                    />
                    {middayMelt.badge && (
                      <span
                        role="status"
                        className="absolute bottom-3 left-3 inline-flex items-center px-3 py-1 rounded-full bg-brand-gold text-brand-navy text-xs font-semibold shadow-sm"
                      >
                        {middayMelt.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-ink-muted uppercase">
                        {middayMelt.occasionLabel}
                      </span>
                      <span
                        className="text-sm text-brand-navy tabular-nums"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {formatCurrency(middayMelt.price)}
                      </span>
                    </div>
                    <h3
                      className="text-[22px] leading-[28px] font-semibold text-brand-navy text-balance"
                      style={FONT_DISPLAY}
                    >
                      {middayMelt.name}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {middayMelt.description}
                    </p>
                  </div>
                  {renderClaimButton(middayMelt)}
                </div>
              </article>
            )}

            {/* 4. Staggered Wide Editorial Card (5 cols, offset downward) */}
            {isVisible(pastaDuo) && (
              <article className="lg:col-span-5 lg:pt-12 flex flex-col">
                <div className="relative">
                  <img
                    src={pastaDuo.image}
                    alt={pastaDuo.imageAlt}
                    referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                    className="w-full h-64 object-cover rounded-3xl border border-outline-soft"
                  />
                  {pastaDuo.badge && (
                    <span
                      role="status"
                      className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full bg-brand-red-bright text-white text-xs font-semibold shadow-sm"
                    >
                      {pastaDuo.badge}
                    </span>
                  )}
                </div>
                <div className="relative z-10 -mt-14 ml-4 sm:ml-8 mr-2 rounded-3xl bg-surface-container border border-outline-soft p-6 shadow-md flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-offers-tertiary uppercase">
                      {pastaDuo.occasionLabel}
                    </span>
                    <span
                      className="text-sm text-brand-navy tabular-nums"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {formatCurrency(pastaDuo.price)}
                    </span>
                  </div>
                  <h3
                    className="text-[22px] leading-[28px] font-semibold text-brand-navy text-balance"
                    style={FONT_DISPLAY}
                  >
                    {pastaDuo.name}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {pastaDuo.description}
                  </p>
                  <div className="pt-1">{renderClaimButton(pastaDuo)}</div>
                </div>
              </article>
            )}

            {/* 5. Compact Portrait Accent Card (3 cols) */}
            {isVisible(sweetFinale) && (
              <article className="lg:col-span-3 rounded-3xl bg-surface-card border border-outline-soft overflow-hidden shadow-sm flex flex-col">
                <img
                  src={sweetFinale.image}
                  alt={sweetFinale.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-56 object-cover"
                />
                <div className="relative z-10 -mt-5 mx-4 rounded-full bg-brand-navy text-brand-cream px-4 py-1.5 flex items-center justify-between gap-2 shadow-sm">
                  <span className="text-xs font-semibold text-brand-gold">
                    {sweetFinale.occasionLabel}
                  </span>
                  <span
                    className="text-sm text-brand-cream tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {formatCurrency(sweetFinale.price)}
                  </span>
                </div>
                <div className="p-6 pt-4 flex flex-col justify-between gap-4 flex-1">
                  <div className="flex flex-col gap-1.5">
                    <h3
                      className="text-[22px] leading-[28px] font-semibold text-brand-navy text-balance"
                      style={FONT_DISPLAY}
                    >
                      {sweetFinale.name}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {sweetFinale.description}
                    </p>
                  </div>
                  {renderClaimButton(sweetFinale)}
                </div>
              </article>
            )}

            {/* 6. Full-Width Panoramic Editorial Finale (12 cols) */}
            {isVisible(officeSpread) && (
              <article className="lg:col-span-12 pt-2 grid grid-cols-1 lg:grid-cols-12 items-center">
                <div className="lg:col-span-7 relative">
                  <img
                    src={officeSpread.image}
                    alt={officeSpread.imageAlt}
                    referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                    className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-3xl shadow-md border border-outline-soft"
                  />
                  {officeSpread.badge && (
                    <span
                      role="status"
                      className="absolute top-4 left-4 inline-flex items-center px-3.5 py-1.5 rounded-full bg-brand-red-bright text-white text-xs font-semibold shadow-sm"
                    >
                      {officeSpread.badge}
                    </span>
                  )}
                </div>
                <div className="lg:col-span-5 lg:-ml-20 -mt-12 lg:mt-0 mx-2 lg:mx-0 relative z-10 rounded-3xl bg-surface-card border border-outline-soft p-8 shadow-lg flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-soft pb-2">
                    <span className="text-[13px] font-semibold text-offers-tertiary uppercase">
                      {officeSpread.occasionLabel}
                    </span>
                    <span
                      className="text-sm text-brand-navy tabular-nums"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {formatCurrency(officeSpread.price)}
                    </span>
                  </div>
                  <h3
                    className="text-2xl lg:text-4xl font-semibold text-brand-navy text-balance"
                    style={FONT_DISPLAY}
                  >
                    Office &amp; Party Spread
                  </h3>
                  <p className="text-base text-ink-muted leading-relaxed">
                    {officeSpread.description}
                  </p>
                  <div className="pt-1">
                    {renderClaimButton(officeSpread, 'w-full sm:w-auto px-8 py-3')}
                  </div>
                </div>
              </article>
            )}
          </div>
        </section>

        {/* Limited-Time Weekend Flash Banner */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-16">
          <div className="rounded-3xl bg-brand-navy text-brand-cream p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="text-[13px] font-semibold text-brand-gold uppercase tracking-wide">
                {WEEKEND_DROP_OFFER.occasionLabel}
              </span>
              <h2
                className="text-2xl lg:text-4xl font-semibold text-brand-cream leading-tight"
                style={FONT_DISPLAY}
              >
                {WEEKEND_DROP_OFFER.name}
              </h2>
              <p className="text-base text-brand-cream/90 leading-relaxed">
                {WEEKEND_DROP_OFFER.description}
              </p>
              <div className="flex items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => handleClaim(WEEKEND_DROP_OFFER)}
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-bold text-[15px] transition-colors cursor-pointer ${
                    claimedId === WEEKEND_DROP_OFFER.id
                      ? 'bg-white text-brand-navy'
                      : 'bg-brand-gold text-brand-navy hover:bg-gold-hover'
                  }`}
                >
                  {claimedId === WEEKEND_DROP_OFFER.id ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Added to Enquiry</span>
                    </>
                  ) : (
                    <span>Claim Weekend Drop ({formatCurrency(WEEKEND_DROP_OFFER.price)})</span>
                  )}
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <img
                src={WEEKEND_DROP_OFFER.image}
                alt={WEEKEND_DROP_OFFER.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-44 sm:h-52 object-cover rounded-2xl border border-outline-strong"
              />
              <img
                src={WEEKEND_DROP_OFFER.secondaryImage}
                alt={WEEKEND_DROP_OFFER.secondaryImageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-44 sm:h-52 object-cover rounded-2xl border border-outline-strong"
              />
            </div>
          </div>
        </section>

        {/* Live Enquiry Summary Strip */}
        <section id="enquiry-summary" className="max-w-4xl mx-auto px-6 lg:px-8 pb-16 scroll-mt-20">
          <div className="rounded-3xl bg-surface-card border border-outline-soft p-8 shadow-sm flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-outline-soft pb-4">
              <div>
                <h2 className="text-[22px] font-semibold text-brand-navy" style={FONT_DISPLAY}>
                  Your Selected Combos
                </h2>
                <p className="text-sm text-ink-muted">Ready to send to craveclub.lowerparel@gmail.com</p>
              </div>
              <span
                className="text-base font-bold text-brand-navy tabular-nums"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {formatCurrency(subtotal)}
              </span>
            </div>

            {enquiryItems.length > 0 ? (
              <ul className="flex flex-col gap-1.5 text-base text-ink-primary">
                {enquiryItems.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-2">
                    <span>
                      {item.quantity > 1 ? `${item.quantity}x ` : ''}
                      {item.name}
                    </span>
                    <span
                      className="text-sm text-brand-navy tabular-nums"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-ink-muted">
                No combos selected yet. Tap any bundle above to add it to your enquiry.
              </p>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={() => navClick('menu')}
                className="text-[13px] font-semibold text-brand-navy hover:text-offers-tertiary transition-colors cursor-pointer"
              >
                + Add individual dishes from Menu
              </button>
              <button
                type="button"
                onClick={() => navClick('home', 'enquiry')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-brand-gold text-brand-navy font-bold text-[15px] hover:bg-gold-hover transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Email Order Enquiry</span>
              </button>
            </div>
          </div>
        </section>

        <FaqSection
          heading="Offers, Promo Codes & Party Combo FAQ"
          subtitle="Helpful details on redeeming CRAVE20, LUNCH15, group spreads, and weekend drops."
          items={PAGE_SEO.offers.faqs}
          relatedLinks={PAGE_SEO.offers.relatedLinks}
          onNavigate={navClick}
          variant="light"
          displayFontVar="var(--font-offers-display)"
        />
      </main>

      {/* Footer */}
      <footer className="bg-brand-navy text-brand-cream border-t border-outline-soft/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              {!logoError ? (
                <img
                  src={OFFERS_PAGE_LOGO_URL}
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
              <span className="text-xl font-bold text-brand-cream" style={FONT_DISPLAY}>
                The Crave Club
              </span>
            </div>
            <p className="text-sm text-brand-cream/85 max-w-sm">
              Good Food. Great Mood. Cloud kitchen serving fresh burgers, pizza, pasta, loaded fries, and house desserts.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col gap-2">
            <p className="text-base font-bold text-brand-gold">Pages</p>
            <div className="grid grid-cols-2 gap-1.5 text-sm">
              <a href="/" onClick={(e) => { e.preventDefault(); navClick('home'); }} className="text-left text-brand-cream hover:text-brand-gold">
                Home
              </a>
              <a href="/menu" onClick={(e) => { e.preventDefault(); navClick('menu'); }} className="text-left text-brand-cream hover:text-brand-gold">
                Menu
              </a>
              <a href="/offers-and-combos" onClick={(e) => { e.preventDefault(); navClick('offers'); }} className="text-left text-brand-cream hover:text-brand-gold">
                Offers &amp; Combos
              </a>
              <a href="/about-us" onClick={(e) => { e.preventDefault(); navClick('about'); }} className="text-left text-brand-cream hover:text-brand-gold">
                About Us
              </a>
              <a href="/blog" onClick={(e) => { e.preventDefault(); navClick('blog'); }} className="text-left text-brand-cream hover:text-brand-gold">
                Blog
              </a>
              <a href="/contact-us" onClick={(e) => { e.preventDefault(); navClick('contact'); }} className="text-left text-brand-cream hover:text-brand-gold">
                Contact Us
              </a>
            </div>
          </div>
          <div className="md:col-span-3 flex flex-col gap-2">
            <p className="text-base font-bold text-brand-gold">Order Enquiries</p>
            <a
              href="mailto:craveclub.lowerparel@gmail.com"
              className="text-sm text-brand-cream hover:text-brand-gold break-all"
            >
              craveclub.lowerparel@gmail.com
            </a>
            <p className="text-xs text-brand-cream/75 leading-relaxed">
              Bay 22, Kamala Mills Compound, Lower Parel, Mumbai 400013
            </p>
            <p className="text-sm text-brand-cream/80">© 2026 The Crave Club</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
