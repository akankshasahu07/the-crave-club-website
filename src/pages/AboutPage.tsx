import React, { useState } from 'react';
import { Mail, Menu, X } from 'lucide-react';
import type { PageRoute } from '../data/pagesData';
import { BrandEmblem } from '../components/BrandEmblem';
import { FaqSection } from '../components/FaqSection';
import { PAGE_SEO } from '../data/seoData';

interface AboutPageProps {
  totalItems: number;
  onOpenDrawer: () => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const ABOUT_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCr3vZ8ksMk7W7BUsqRO37fQLEpHCZq6fndBL7nC2dwiye07HLhPa25QASpsXBU5RFBaY6EFoIVq8v2utMiZnZqQ37kOKgktIzKjhD2BM2sYKD_2E5w6amsVCn6Dtw8Ihy_pX82a2oNm0cn5Ols8-y7oUH1vr2ImorEz1h7CCgj5PoJ9-3KdP7rcwGIglgiAP6xzyX1BZKwkrND3wtIGMtKud9ZIr-qSotV0Z1FrNp0-KjeBU6KfAnKE6A';

const ABOUT_HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrA9s5Iyvjj8nz0HlKY4I6UxbDf-LcqlcsXyVc6V7Q0OO9Dd8pyphKKbttXFqVKIGOpEdrCE4mPvQ9JWlxtWqiLPM34gl-JjzAws7qfTXaMzPEmTer_Bdw8GFAUAPkvbezVWawxGbnBXa707Zrl-11fBhRTWTsrMiA7MXmYcZjb6lzRuHHMbEVHX8WmG7lvlAdpYSy06yj1_r3VxxoFa2hX5iGpy7JXwR9pHzEfnsEHQFF5mtQ';

const CHAPTER_1_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrDxXrnhNiFp2UQPKr5ZrAocgpmkItansJKS944kfRo0r2OcMOHFpJFLyzxjNDTU1o6siOP7AImCSZJ2qOAV4s7kof2VB_FEJeOpNor23-LU-cVvgMMo6fk0gyvcZabGraed3HkcIqHZkYeqmDWUY-mTVF5d96UhJKseLJe7zR07OE5AgJ4oQsS1Za1w-NchmAOgS7eDDVDFMgGCA8z5gpzSCYAsSjCR-vSwJpqYBi14pn3Btb52KyQs-kuV';

const CHAPTER_2_PIZZA_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrBJPQ4cTSTTQDllnmDPcC1HdXCLb3p7GhA1_cINlT3ELooD0dQrTkn0UxUMl0OpUljR4SB23BTfrL0lx4zbMRkiWSfy8Mn22LCjAGtmuV10EgXAdMbcSywDICKR8_QYj-D12i4AXUDPpRSdiVj0S7y0iXTlDjLixwD_RL8saZxqACWRNXmWTEPt_0Nk9ueCOMUFJIYK_CEHlEg_A6sp8Fv2N24-MnRRyFtOgpIhOad1_hPm';

const CHAPTER_2_TIRAMISU_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrC25BFnnOCZB1m5b4JkS1e-bUvJ6lqCIR9eH9imtcGV_giKaWR8fNyu7BzRHwQU0jCz3JU6QRjSe2GEUzVtTmqEKxo36qR1_k6vOegGN7GS0DSBKJsOgIkxVWRcD5PCYVzvqMnAMOsIInu2oYXcOXz5u2a68r6mQdANKic6So0HD_FoDx9EAAINJRwaBrxu0WVKhWU72-ii5VCWQ_dT2ZGOAIyZbjVyD_ylyxTt-7X2x6GKxO-mBA';

const TEAM_LEADS = [
  {
    role: 'Culinary Director',
    name: 'Chef Aarav Mehta',
    bio: 'Architect of our 48-hour dough program and signature double-smash sear technique.',
  },
  {
    role: 'Pastry & Cold Brew',
    name: 'Nadia Kapoor',
    bio: 'Leads small-batch tiramisu, salted fudge brownies, and 18-hour cold-steeped brews.',
  },
  {
    role: 'Dispatch & Concierge',
    name: 'Rohan Deshmukh',
    bio: 'Ensures steam-vented thermal packaging and 15-minute email catering confirmations.',
  },
];

const FONT_DISPLAY = { fontFamily: 'var(--font-about-display)' };
const FONT_BODY = { fontFamily: 'var(--font-about-body)' };

export const AboutPage: React.FC<AboutPageProps> = ({
  totalItems,
  onOpenDrawer,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const navClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-about-surface text-about-ink antialiased"
      style={FONT_BODY}
    >
      {/* Top Status Strip */}
      <div className="bg-about-espresso text-brand-cream py-2 px-6 text-center border-b border-about-outline">
        <p className="text-sm flex items-center justify-center gap-2 flex-wrap">
          <span
            role="status"
            aria-label="Kitchen Open"
            className="inline-block w-2.5 h-2.5 rounded-full bg-brand-gold"
          />
          <span>Nightly Cloud Bistro • Mon–Thu 11:00 AM – 11:30 PM · Fri–Sun 11:00 AM – 1:00 AM • Crafted to Order</span>
        </p>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 bg-about-surface border-b border-about-outline">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navClick('home')}
            className="flex items-center gap-2 shrink-0 text-left focus-visible:outline-2 focus-visible:outline-brand-gold rounded cursor-pointer"
          >
            {!logoError ? (
              <img
                src={ABOUT_LOGO_URL}
                alt="The Crave Club Logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-12 w-auto object-contain"
              />
            ) : (
              <BrandEmblem className="w-10 h-10 shrink-0" inverted />
            )}
            <div className="hidden sm:flex flex-col">
              <span
                className="text-xl font-bold text-brand-cream leading-none"
                style={FONT_DISPLAY}
              >
                The Crave Club
              </span>
              <span className="text-xs font-semibold text-brand-gold">Espresso Bistro</span>
            </div>
          </button>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-4 lg:gap-7">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navClick('home');
              }}
              className="text-[15px] font-bold text-about-muted hover:text-brand-gold transition-colors pb-1 whitespace-nowrap"
            >
              Home
            </a>
            <a
              href="/menu"
              onClick={(e) => {
                e.preventDefault();
                navClick('menu');
              }}
              className="text-[15px] font-bold text-about-muted hover:text-brand-gold transition-colors pb-1 whitespace-nowrap"
            >
              Menu
            </a>
            <a
              href="/offers-and-combos"
              onClick={(e) => {
                e.preventDefault();
                navClick('offers');
              }}
              className="text-[15px] font-bold text-about-muted hover:text-brand-gold transition-colors pb-1 whitespace-nowrap"
            >
              Offers &amp; Combos
            </a>
            <a
              href="/about-us"
              aria-current="page"
              onClick={(e) => {
                e.preventDefault();
                navClick('about');
              }}
              className="text-[15px] font-bold text-brand-gold border-b-2 border-brand-gold pb-1 whitespace-nowrap"
            >
              About Us
            </a>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                navClick('blog');
              }}
              className="text-[15px] font-bold text-about-muted hover:text-brand-gold transition-colors pb-1 whitespace-nowrap"
            >
              Blog
            </a>
            <a
              href="/contact-us"
              onClick={(e) => {
                e.preventDefault();
                navClick('contact');
              }}
              className="text-[15px] font-bold text-about-muted hover:text-brand-gold transition-colors pb-1 whitespace-nowrap"
            >
              Contact Us
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenDrawer}
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 rounded-full bg-brand-gold text-about-navy font-bold shadow-sm hover:bg-gold-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-about-surface-low text-brand-cream border border-about-outline cursor-pointer"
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
            className="md:hidden border-t border-about-outline bg-about-surface-low px-6 py-4 flex flex-col gap-2"
          >
            <button type="button" onClick={() => navClick('home')} className="text-left text-[15px] font-bold text-about-muted py-1.5 cursor-pointer">
              Home
            </button>
            <button type="button" onClick={() => navClick('menu')} className="text-left text-[15px] font-bold text-about-muted py-1.5 cursor-pointer">
              Menu
            </button>
            <button type="button" onClick={() => navClick('offers')} className="text-left text-[15px] font-bold text-about-muted py-1.5 cursor-pointer">
              Offers &amp; Combos
            </button>
            <button type="button" onClick={() => navClick('about')} className="text-left text-[15px] font-bold text-brand-gold py-1.5 cursor-pointer">
              About Us
            </button>
            <button type="button" onClick={() => navClick('blog')} className="text-left text-[15px] font-bold text-about-muted py-1.5 cursor-pointer">
              Blog
            </button>
            <button type="button" onClick={() => navClick('contact')} className="text-left text-[15px] font-bold text-about-muted py-1.5 cursor-pointer">
              Contact Us
            </button>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Centered Magazine Masthead Hero */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pt-8 pb-16 flex flex-col items-center text-center gap-6">
          <span
            role="status"
            className="inline-flex items-center px-4 py-1.5 rounded-full bg-brand-red-bright text-white text-xs font-semibold"
          >
            The Crave Club • Est. 2023
          </span>
          <h1
            className="text-[28px] leading-[34px] lg:text-[44px] lg:leading-[50px] font-bold tracking-[-0.4px] text-brand-cream text-balance max-w-3xl"
            style={FONT_DISPLAY}
          >
            Crafted After Dark. Delivered Like Fine Comfort.
          </h1>
          <p className="text-lg text-about-muted max-w-2xl text-pretty leading-relaxed">
            We traded white tablecloths for a high-heat culinary studio dedicated to blistered stone-baked crusts, lacy smash burgers, and slow-simmered sauces that arrive steaming hot.
          </p>
          <div className="w-full relative pt-2">
            <img
              src={ABOUT_HERO_IMAGE}
              alt="Signature Crave Club feast spread in warm bistro lighting with smash burgers, pizza, and fries"
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="w-full h-72 sm:h-96 lg:h-[460px] object-cover rounded-3xl border border-about-outline shadow-lg"
            />
          </div>
        </section>

        {/* Alternating Editorial Chapters */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-16 flex flex-col gap-16">
          {/* Chapter 1: Ingredients */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <img
                src={CHAPTER_1_IMAGE}
                alt="Fresh heirloom tomatoes, basil, garlic, and brioche buns"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-full h-72 sm:h-80 object-cover rounded-3xl border border-about-outline"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span
                className="text-sm text-brand-gold"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                01 / MORNING PROVENANCE
              </span>
              <h2
                className="text-2xl lg:text-4xl font-semibold text-brand-cream text-balance"
                style={FONT_DISPLAY}
              >
                Every Sauce Simmers Before Sunrise.
              </h2>
              <p className="text-base text-about-muted leading-relaxed">
                Before the lunch rush begins, our prep cooks crush San Marzano tomatoes, roast whole bulbs of garlic in olive oil, and portion 48-hour cold-fermented dough balls. Nothing arrives pre-mixed or frozen.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-1">
                <div className="rounded-2xl bg-about-surface-low border border-about-outline p-4">
                  <span
                    className="text-sm text-brand-gold"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    48 Hours
                  </span>
                  <p className="text-sm text-about-muted mt-1">
                    Cold dough fermentation for airy crusts
                  </p>
                </div>
                <div className="rounded-2xl bg-about-surface-low border border-about-outline p-4">
                  <span
                    className="text-sm text-brand-gold"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    450°F
                  </span>
                  <p className="text-sm text-about-muted mt-1">
                    Flat-top sear for caramelized edges
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Chapter 2: Stone-Baked & Pastry Craft */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col gap-4">
              <span
                className="text-sm text-brand-gold"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                02 / THE PASS &amp; PASTRY
              </span>
              <h2
                className="text-2xl lg:text-4xl font-semibold text-brand-cream text-balance"
                style={FONT_DISPLAY}
              >
                From Blistered Pies to Espresso Tiramisu.
              </h2>
              <p className="text-base text-about-muted leading-relaxed">
                Our kitchen pairs savory comfort with an in-house pastry bench. While firehouse pepperoni pies blister on stone decks, our pastry team layers espresso-soaked ladyfingers with whipped mascarpone for late-night sweet cravings.
              </p>
              <div className="flex flex-wrap gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => navClick('menu')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-gold text-about-navy font-bold text-[15px] hover:bg-gold-hover transition-colors cursor-pointer"
                >
                  <span>Explore the Menu</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2 grid grid-cols-2 gap-4">
              <img
                src={CHAPTER_2_PIZZA_IMAGE}
                alt="Stone-baked pepperoni pizza"
                referrerPolicy="no-referrer"
                className="w-full h-64 sm:h-72 object-cover rounded-3xl border border-about-outline"
              />
              <img
                src={CHAPTER_2_TIRAMISU_IMAGE}
                alt="Espresso mascarpone tiramisu"
                referrerPolicy="no-referrer"
                className="w-full h-64 sm:h-72 object-cover rounded-3xl border border-about-outline"
              />
            </div>
          </div>
        </section>

        {/* 3-Column Chef & Promise Strip */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-16">
          <div className="rounded-3xl bg-about-surface-low border border-about-outline p-8 lg:p-12 flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-about-outline pb-4">
              <div>
                <span className="text-[13px] font-semibold text-brand-gold uppercase">
                  The Crew Behind the Pass
                </span>
                <h2
                  className="text-2xl lg:text-4xl font-semibold text-brand-cream"
                  style={FONT_DISPLAY}
                >
                  Three Leads. One Standard.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navClick('contact')}
                className="text-[15px] font-bold text-brand-gold hover:underline cursor-pointer self-start md:self-auto"
              >
                Book Group Catering →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {TEAM_LEADS.map((member) => (
                <article
                  key={member.name}
                  className="h-full rounded-2xl bg-about-surface border border-about-outline p-6 flex flex-col gap-1.5"
                >
                  <span className="text-xs font-semibold text-brand-gold uppercase">
                    {member.role}
                  </span>
                  <h3
                    className="text-[22px] leading-[28px] font-semibold text-brand-cream"
                    style={FONT_DISPLAY}
                  >
                    {member.name}
                  </h3>
                  <p className="text-sm text-about-muted leading-relaxed">{member.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <FaqSection
          heading="About Our Kitchen & Standards"
          subtitle="Learn more about our Lower Parel studio, daily small-batch prep, and team."
          items={PAGE_SEO.about.faqs}
          relatedLinks={PAGE_SEO.about.relatedLinks}
          onNavigate={navClick}
          variant="about"
          displayFontVar="var(--font-about-display)"
        />
      </main>

      {/* Footer */}
      <footer className="bg-about-navy text-brand-cream border-t border-about-outline">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              {!logoError ? (
                <img
                  src={ABOUT_LOGO_URL}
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
