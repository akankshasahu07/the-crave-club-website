import React, { useState } from 'react';
import { ArrowRight, Mail, Menu, X } from 'lucide-react';
import { BrandEmblem } from '../components/BrandEmblem';
import { FaqSection } from '../components/FaqSection';
import { PAGE_SEO } from '../data/seoData';
import { OFFERS_PAGE_LOGO_URL, type PageRoute } from '../data/pagesData';

interface BlogPageProps {
  totalItems: number;
  onOpenDrawer: () => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

type BlogCategory = 'All' | 'Packaging' | 'Desserts' | 'Ingredients';

interface BlogDispatchCard {
  id: string;
  category: Exclude<BlogCategory, 'All'>;
  badgeLabel: string;
  meta: string;
  title: string;
  excerpt: string;
  author: string;
  image: string;
  imageAlt: string;
  targetPage: PageRoute;
}

const COVER_STORY_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCqAER1RgRFqR6ry0hn76bfifDKtguCLhael1LBNdegQrOh3eeyfvNWsEoW3nI0GL6Si8g6mu4VaywmGoRR69RnWDwG5lHuY-xhOGUyLlRqti8bsU_QmOIxUJXbfaMfpaa9wwMckuH0d9l4Mh3lsDKhoDqNLrK4ODnas-Q-7IWrw_CItYrdp7DL5oHxGyzP_etQNDXGprynHRPVG_qYUNPnLyMhwaF3qdLVB_hmN_6vNncXPfQ';

const BLOG_FILTER_CHIPS: Array<{ id: BlogCategory; label: string }> = [
  { id: 'All', label: 'All Stories' },
  { id: 'Packaging', label: 'Packaging' },
  { id: 'Desserts', label: 'Desserts & Drinks' },
  { id: 'Ingredients', label: 'Ingredients' },
];

const BLOG_DISPATCHES: BlogDispatchCard[] = [
  {
    id: 'loaded-fries-packaging',
    category: 'Packaging',
    badgeLabel: 'Packaging',
    meta: '3 min read • Dispatch #12',
    title: 'How We Keep Loaded Fries Crispy on Every Ride',
    excerpt:
      'Steam vents, double-fry timing, and why cheddar sauce rides in its own insulated cup when needed.',
    author: 'Rohan Deshmukh',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCGU1k-PfgRxt0eMjcONfoxSkngjX1cNECMRwV3I-obLcir0NI60MLXKZKjAkvfHIp_XXfOkLHypGYxQcDFvvzhAuOSmNURrU8G8vkTStyNHSEZdDbqb2sbmn-MkipWzPPTVc2W_h3LORaxf_rYdWTBJWx_WkFgDfR3DG50h0gWvNFShSD34KUYxcxuwWyYQsbeldpROHtVdXI9sjmvvGMltpnm9xLCVsgHNkFB9VaKoZbG_VKx6be3',
    imageAlt: 'Insulated packaging for crispy loaded fries',
    targetPage: 'offers',
  },
  {
    id: 'cold-brew-tiramisu',
    category: 'Desserts',
    badgeLabel: 'Desserts & Drinks',
    meta: '5 min read • Dispatch #13',
    title: 'Pairing Cold Brew With House Tiramisu',
    excerpt:
      'How dark-roast espresso balances mascarpone richness for the ultimate late-night sweet finish.',
    author: 'Nadia Kapoor',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAcFrk54rSS6RndRlrH1EUW6gjACIUSsJ55WfeEzBhgLc9sSJD8gg-YpLlHB-y1TC0QejflYO9ppUuc7-X2MVqC-Mi7pPoAC9GLwleSzt_3_OMVubsz9CzLxDczZ-mNmfIv-PtHVN8LhadBqPPgIgvCD7cVE7_scSt8KUGWDxOzTYbrxuqfinB8xBC747SVOU8Krw-g_cXl_lVX61IGUzg9I6oS4H_YSfJAj9z8VU26UW6o6-Sp5NvD',
    imageAlt: 'Cold brew espresso pairing with house tiramisu',
    targetPage: 'menu',
  },
  {
    id: 'cold-fermented-pizza-crust',
    category: 'Ingredients',
    badgeLabel: 'Ingredients',
    meta: '4 min read • Dispatch #14',
    title: '48-Hour Cold Fermentation Behind Our Pizza Crust',
    excerpt:
      'Why patience in the walk-in cooler creates airy, blistered edges that stay crisp from oven to table.',
    author: 'Chef Aarav Mehta',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDxXrnhNiFp2UQPKr5ZrAocgpmkItansJKS944kfRo0r2OcMOHFpJFLyzxjNDTU1o6siOP7AImCSZJ2qOAV4s7kof2VB_FEJeOpNor23-LU-cVvgMMo6fk0gyvcZabGraed3HkcIqHZkYeqmDWUY-mTVF5d96UhJKseLJe7zR07OE5AgJ4oQsS1Za1w-NchmAOgS7eDDVDFMgGCA8z5gpzSCYAsSjCR-vSwJpqYBi14pn3Btb52KyQs-kuV',
    imageAlt: 'Fresh ingredients for 48-hour cold fermented pizza dough',
    targetPage: 'menu',
  },
];

export const BlogPage: React.FC<BlogPageProps> = ({
  totalItems,
  onOpenDrawer,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('All');
  const [email, setEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<string | null>(null);

  const navClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  const visibleDispatches =
    activeCategory === 'All'
      ? BLOG_DISPATCHES
      : BLOG_DISPATCHES.filter((post) => post.category === activeCategory);

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setNewsletterStatus(
      `Thanks! We'll send weekly Crave Dispatch notes to ${trimmed}.`
    );
    setEmail('');
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-brand-cream text-ink-primary antialiased"
      style={{ fontFamily: 'var(--font-blog-body)' }}
    >
      {/* Top Status Strip */}
      <div className="bg-brand-navy text-brand-cream py-2 px-6 text-center">
        <p className="text-[14px] leading-5 flex items-center justify-center gap-2 flex-wrap">
          <span
            role="status"
            aria-label="Kitchen Open"
            className="inline-block w-2.5 h-2.5 rounded-full bg-brand-gold shrink-0"
          />
          <span>
            Kitchen Open Daily 11:00 AM – 11:30 PM • Direct Email &amp; Catering
            Enquiries Welcome
          </span>
        </p>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-brand-cream border-b border-outline-soft">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navClick('home')}
            className="flex items-center gap-2 shrink-0 focus-visible:outline-2 focus-visible:outline-brand-navy rounded cursor-pointer"
          >
            {!logoError ? (
              <img
                src={OFFERS_PAGE_LOGO_URL}
                alt="The Crave Club Logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-12 w-auto object-contain shrink-0"
              />
            ) : (
              <BrandEmblem className="w-11 h-11 shrink-0" />
            )}
            <div className="hidden sm:flex flex-col text-left">
              <span
                className="text-[20px] font-bold text-brand-navy leading-none"
                style={{ fontFamily: 'var(--font-blog-display)' }}
              >
                The Crave Club
              </span>
              <span className="text-[12px] font-semibold tracking-[0.3px] text-ink-muted">
                Cloud Kitchen
              </span>
            </div>
          </button>

          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-4 lg:gap-6"
          >
            <button
              type="button"
              onClick={() => navClick('home')}
              className="text-[15px] font-bold tracking-[0.2px] text-ink-muted hover:text-brand-navy transition-colors pb-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navClick('menu')}
              className="text-[15px] font-bold tracking-[0.2px] text-ink-muted hover:text-brand-navy transition-colors pb-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => navClick('offers')}
              className="text-[15px] font-bold tracking-[0.2px] text-ink-muted hover:text-brand-navy transition-colors pb-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Offers &amp; Combos
            </button>
            <button
              type="button"
              onClick={() => navClick('about')}
              className="text-[15px] font-bold tracking-[0.2px] text-ink-muted hover:text-brand-navy transition-colors pb-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              About Us
            </button>
            <a
              href="/blog"
              aria-current="page"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[15px] font-bold tracking-[0.2px] text-brand-navy border-b-2 border-brand-gold pb-1 whitespace-nowrap shrink-0"
            >
              Blog
            </a>
            <button
              type="button"
              onClick={() => navClick('contact')}
              className="text-[15px] font-bold tracking-[0.2px] text-ink-muted hover:text-brand-navy transition-colors pb-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact Us
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenDrawer}
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 rounded-full bg-brand-gold text-brand-navy font-bold shadow-sm hover:bg-gold-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="text-[15px]">Order Enquiry</span>
              <span
                role="status"
                aria-label={`${totalItems} items in enquiry`}
                className="inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full bg-brand-red-bright text-white text-[12px] font-semibold tabular-nums"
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
            className="md:hidden border-t border-outline-soft bg-white px-6 py-4 flex flex-col gap-2"
          >
            <button
              type="button"
              onClick={() => navClick('home')}
              className="text-left text-[15px] font-bold text-ink-muted py-1.5 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navClick('menu')}
              className="text-left text-[15px] font-bold text-ink-muted py-1.5 cursor-pointer"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => navClick('offers')}
              className="text-left text-[15px] font-bold text-ink-muted py-1.5 cursor-pointer"
            >
              Offers &amp; Combos
            </button>
            <button
              type="button"
              onClick={() => navClick('about')}
              className="text-left text-[15px] font-bold text-ink-muted py-1.5 cursor-pointer"
            >
              About Us
            </button>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left text-[15px] font-bold text-brand-navy py-1.5"
            >
              Blog
            </a>
            <button
              type="button"
              onClick={() => navClick('contact')}
              className="text-left text-[15px] font-bold text-ink-muted py-1.5 cursor-pointer"
            >
              Contact Us
            </button>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* 1. Broadsheet Masthead & Overlapping Editorial Cover Story */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pt-8 pb-16 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-brand-navy pb-6">
            <div className="flex flex-col gap-1 max-w-2xl">
              <span
                role="status"
                className="self-start inline-flex items-center px-3.5 py-1 rounded-full bg-brand-red-bright text-white text-[12px] font-semibold tracking-[0.3px]"
              >
                The Crave Journal • Issue 14
              </span>
              <h1
                className="text-[28px] lg:text-[44px] leading-[34px] lg:leading-[50px] tracking-[-0.2px] lg:tracking-[-0.4px] font-bold text-brand-navy text-balance"
                style={{ fontFamily: 'var(--font-blog-display)' }}
              >
                Stories From the Pass.
              </h1>
            </div>
            <p className="text-[16px] leading-6 tracking-[0.1px] text-ink-muted max-w-sm">
              Kitchen craft, sauce notes, packaging experiments, and pairing
              guides straight from our chefs.
            </p>
          </div>

          {/* Overlapping Editorial Cover Story */}
          <article className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0">
            <div className="lg:col-span-7 relative rounded-[24px] overflow-hidden shadow-lg h-72 sm:h-96 lg:h-[420px]">
              <img
                src={COVER_STORY_IMAGE}
                alt="Double smash burger with crisp lace edges seared fresh at The Crave Club"
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
              <span
                role="status"
                className="absolute top-4 left-4 inline-flex items-center px-3.5 py-1 rounded-full bg-brand-gold text-brand-navy text-[12px] font-semibold tracking-[0.3px] shadow-sm"
              >
                Cover Story
              </span>
            </div>

            <div className="lg:col-span-5 lg:-ml-16 relative z-10 rounded-[24px] bg-brand-navy text-brand-cream p-8 lg:p-10 shadow-xl flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold tracking-[0.3px] text-brand-gold uppercase">
                    Kitchen Craft
                  </span>
                  <span
                    className="text-[14px] text-brand-cream/80"
                    style={{ fontFamily: 'var(--font-blog-mono)' }}
                  >
                    4 min read
                  </span>
                </div>
                <h2
                  className="text-[24px] lg:text-[36px] leading-[30px] lg:leading-[42px] tracking-[-0.15px] lg:tracking-[-0.25px] font-semibold text-brand-cream text-balance"
                  style={{ fontFamily: 'var(--font-blog-display)' }}
                >
                  Why Lace-Crisp Edges Make a Better Smash Burger
                </h2>
                <p className="text-[16px] leading-6 tracking-[0.1px] text-brand-cream/90">
                  The 450°F flat-top temperature, 80/20 chuck-brisket blend, and
                  clarified-butter brioche seal behind our bestselling double
                  smash.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-ink-muted/70">
                <p className="text-[12px] font-semibold tracking-[0.3px] text-brand-cream/80 text-balance">
                  By Chef Aarav Mehta • Dec 18, 2026
                </p>
                <button
                  type="button"
                  onClick={() => navClick('menu')}
                  className="self-start max-w-full min-w-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-gold text-brand-navy text-[13px] font-semibold tracking-[0.25px] whitespace-nowrap hover:bg-gold-hover transition-colors cursor-pointer"
                >
                  <span className="truncate">Order Smash Burger</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        </section>

        {/* 2. 3-Column Editorial Grid */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-16 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-soft pb-6">
            <div className="flex flex-col gap-1">
              <span className="text-[13px] font-semibold tracking-[0.25px] text-brand-red uppercase">
                Latest Dispatches
              </span>
              <h2
                className="text-[24px] lg:text-[36px] leading-[30px] lg:leading-[42px] tracking-[-0.15px] lg:tracking-[-0.25px] font-semibold text-brand-navy"
                style={{ fontFamily: 'var(--font-blog-display)' }}
              >
                Three Reads From the Kitchen
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-1"
              role="group"
              aria-label="Filter articles by topic"
            >
              {BLOG_FILTER_CHIPS.map((chip) => {
                const isActive = activeCategory === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(chip.id)}
                    className={`px-4 py-2 rounded-full text-[13px] font-semibold tracking-[0.25px] transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-brand-navy text-white'
                        : 'bg-white text-brand-navy border border-outline-soft hover:bg-surface-container'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {visibleDispatches.map((post) => (
              <article
                key={post.id}
                className="h-full rounded-[24px] bg-white border border-outline-soft overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="relative">
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-52 object-cover"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-brand-navy/90 text-brand-cream text-[12px] font-semibold tracking-[0.3px]">
                      {post.badgeLabel}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col gap-1">
                    <span
                      className="text-[14px] leading-5 text-ink-muted"
                      style={{ fontFamily: 'var(--font-blog-mono)' }}
                    >
                      {post.meta}
                    </span>
                    <h3 className="text-[20px] leading-[26px] font-bold text-brand-navy">
                      {post.title}
                    </h3>
                    <p className="text-[14px] leading-5 tracking-[0.15px] text-ink-muted">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2 border-t border-outline-soft/60 flex items-center justify-between">
                  <span className="text-[12px] font-semibold tracking-[0.3px] text-ink-muted">
                    {post.author}
                  </span>
                  <button
                    type="button"
                    onClick={() => navClick(post.targetPage)}
                    className="text-[13px] font-semibold tracking-[0.25px] text-brand-navy hover:text-brand-red inline-flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    Read Story
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Chef's Re-Crisp Guide & Weekly Dispatch (Stacked Full-Width) */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-16 flex flex-col gap-8">
          <div className="rounded-[24px] bg-brand-navy text-brand-cream p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col gap-2">
              <span className="text-[13px] font-semibold tracking-[0.25px] text-brand-gold uppercase">
                Kitchen Tips • Save for Later
              </span>
              <h2
                className="text-[24px] lg:text-[36px] leading-[30px] lg:leading-[42px] tracking-[-0.15px] lg:tracking-[-0.25px] font-semibold text-brand-cream text-balance"
                style={{ fontFamily: 'var(--font-blog-display)' }}
              >
                The 3-Minute Chef Re-Crisp Guide.
              </h2>
              <p className="text-[16px] leading-6 tracking-[0.1px] text-brand-cream/90">
                Ordered an extra stone-baked pie or loaded fries for midnight?
                Skip the microwave and bring back the crunch:
              </p>
            </div>
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-[16px] bg-offers-dark-container p-4 flex flex-col gap-1">
                <span
                  className="text-[14px] leading-5 text-brand-gold"
                  style={{ fontFamily: 'var(--font-blog-mono)' }}
                >
                  375°F • 3 Mins
                </span>
                <p className="text-[14px] leading-5 tracking-[0.15px] text-brand-cream/90">
                  Air-fryer basket for Loaded Fries &amp; Garlic Bread.
                </p>
              </div>
              <div className="rounded-[16px] bg-offers-dark-container p-4 flex flex-col gap-1">
                <span
                  className="text-[14px] leading-5 text-brand-gold"
                  style={{ fontFamily: 'var(--font-blog-mono)' }}
                >
                  Cast Iron • 4 Mins
                </span>
                <p className="text-[14px] leading-5 tracking-[0.15px] text-brand-cream/90">
                  Covered skillet on medium-low for blistered pizza slices.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[24px] bg-surface-container border border-outline-soft p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 flex flex-col gap-1">
              <span className="text-[13px] font-semibold tracking-[0.25px] text-brand-red uppercase">
                Weekly Crave Dispatch
              </span>
              <h2
                className="text-[28px] leading-[34px] tracking-[-0.1px] font-semibold text-brand-navy text-balance"
                style={{ fontFamily: 'var(--font-blog-display)' }}
              >
                Get Secret Menu Drops &amp; Kitchen Notes.
              </h2>
              <p className="text-[14px] leading-5 tracking-[0.15px] text-ink-muted">
                One email a week—weekend flash combos, new dessert batches, and
                behind-the-scenes recipes.
              </p>
            </div>
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-2"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 rounded-full bg-white border border-outline-soft px-6 py-3 text-[16px] text-ink-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus:border-brand-navy"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-brand-gold text-brand-navy text-[15px] font-bold tracking-[0.2px] shadow-sm hover:bg-gold-hover transition-colors whitespace-nowrap cursor-pointer"
                >
                  Subscribe to Dispatch
                </button>
              </form>
              {newsletterStatus && (
                <p
                  role="status"
                  className="text-[13px] font-semibold tracking-[0.25px] text-brand-navy pt-2"
                >
                  {newsletterStatus}
                </p>
              )}
            </div>
          </div>
        </section>

        <FaqSection
          heading="Kitchen Craft & Reheating FAQ"
          subtitle="Answers from our chefs on reheating leftovers, fermentation, and weekly dispatches."
          items={PAGE_SEO.blog.faqs}
          relatedLinks={PAGE_SEO.blog.relatedLinks}
          onNavigate={navClick}
          variant="light"
          displayFontVar="var(--font-blog-display)"
        />
      </main>

      {/* Footer */}
      <footer className="bg-brand-navy text-brand-cream border-t border-outline-soft">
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
                  className="h-10 w-auto object-contain shrink-0"
                />
              ) : (
                <BrandEmblem className="w-9 h-9 shrink-0" inverted />
              )}
              <span
                className="text-[20px] font-bold text-brand-cream"
                style={{ fontFamily: 'var(--font-blog-display)' }}
              >
                The Crave Club
              </span>
            </div>
            <p className="text-[14px] leading-5 text-brand-cream/85 max-w-sm">
              Good Food. Great Mood. Cloud kitchen serving fresh burgers, pizza,
              pasta, loaded fries, and house desserts.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2">
            <p className="text-[16px] font-bold text-brand-gold">Pages</p>
            <div className="grid grid-cols-2 gap-1 text-[14px]">
              <button
                type="button"
                onClick={() => navClick('home')}
                className="text-left text-brand-cream hover:text-brand-gold cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => navClick('menu')}
                className="text-left text-brand-cream hover:text-brand-gold cursor-pointer"
              >
                Menu
              </button>
              <button
                type="button"
                onClick={() => navClick('offers')}
                className="text-left text-brand-cream hover:text-brand-gold cursor-pointer"
              >
                Offers &amp; Combos
              </button>
              <button
                type="button"
                onClick={() => navClick('about')}
                className="text-left text-brand-cream hover:text-brand-gold cursor-pointer"
              >
                About Us
              </button>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left text-brand-cream hover:text-brand-gold"
              >
                Blog
              </a>
              <button
                type="button"
                onClick={() => navClick('contact')}
                className="text-left text-brand-cream hover:text-brand-gold cursor-pointer"
              >
                Contact Us
              </button>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2">
            <p className="text-[16px] font-bold text-brand-gold">
              Order Enquiries
            </p>
            <a
              href="mailto:orders@thecraveclub.com"
              className="text-[14px] text-brand-cream hover:text-brand-gold"
            >
              orders@thecraveclub.com
            </a>
            <p className="text-[14px] text-brand-cream/80">
              © 2026 The Crave Club
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
