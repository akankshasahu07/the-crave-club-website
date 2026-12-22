import React, { useState } from 'react';
import {
  Clock,
  Copy,
  LocateFixed,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  ShoppingBag,
  Store,
  Truck,
  X,
} from 'lucide-react';
import { BrandEmblem } from '../components/BrandEmblem';
import { FaqSection } from '../components/FaqSection';
import { PAGE_SEO } from '../data/seoData';
import type { PageRoute } from '../data/pagesData';

interface ContactPageProps {
  totalItems: number;
  onOpenDrawer: () => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

type ZoneKey = 'lower-parel' | 'worli' | 'prabhadevi' | 'nariman-point';

interface DeliveryZone {
  id: ZoneKey;
  label: string;
  eta: string;
  distance: string;
  fee: string;
}

const CONTACT_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBlBgWs76UfVQGkPojku5Dc-MMzH9kb0gLMdtqhyfXvBsk0D0iMO1yRU67evEVu4VsboQFxM2Jh5FDYz_QDiODQDukLNv0wS73x4fabbcjDGi6iK6gZD38srFaC-Bs8LOlL-aikuGb54OOKw1G894PTowd5yCBIlwAhvCUPcg7E-4pKgy5W4uBVGRTvJJyqlVQpnxfe5A8Ehd1chVgZZp6riF2UX3EgDYZEbeH3YspJbcGxbWXpvwYl7Vs';

const KITCHEN_ADDRESS =
  'Bay 22, Kamala Mills Compound, Senapati Bapat Marg, Lower Parel, Mumbai, Maharashtra 400013';

const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'lower-parel',
    label: 'Lower Parel',
    eta: '14 mins',
    distance: '0.9 km',
    fee: 'Free over ₹499',
  },
  {
    id: 'worli',
    label: 'Worli Sea Face',
    eta: '18 mins',
    distance: '2.3 km',
    fee: 'Free over ₹499',
  },
  {
    id: 'prabhadevi',
    label: 'Prabhadevi',
    eta: '21 mins',
    distance: '3.4 km',
    fee: '₹30 flat fee',
  },
  {
    id: 'nariman-point',
    label: 'Nariman Point',
    eta: '28 mins',
    distance: '7.4 km',
    fee: '₹40 flat fee',
  },
];

export const ContactPage: React.FC<ContactPageProps> = ({
  totalItems,
  onOpenDrawer,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [selectedZoneId, setSelectedZoneId] = useState<ZoneKey>('lower-parel');
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Live Order Support');
  const [notes, setNotes] = useState('');

  const selectedZone =
    DELIVERY_ZONES.find((z) => z.id === selectedZoneId) ?? DELIVERY_ZONES[0];

  const navClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  const scrollToEnquiryForm = () => {
    const el = document.getElementById('enquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setInquirySubmitted(true);
    setName('');
    setPhone('');
    setEmail('');
    setTopic('Live Order Support');
    setNotes('');
  };

  const handleCopyAddress = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(KITCHEN_ADDRESS).catch(() => {});
    }
    setCopiedAddress(true);
    window.setTimeout(() => setCopiedAddress(false), 2000);
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-brand-cream text-ink-primary antialiased"
      style={{ fontFamily: 'var(--font-body)' }}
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
            Mon–Thu 11:00 AM – 11:30 PM · Fri–Sun 11:00 AM – 1:00 AM • Direct Email &amp; Catering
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
                src={CONTACT_LOGO_URL}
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
                style={{ fontFamily: 'var(--font-headline)' }}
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
            <button
              type="button"
              onClick={() => navClick('blog')}
              className="text-[15px] font-bold tracking-[0.2px] text-ink-muted hover:text-brand-navy transition-colors pb-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Blog
            </button>
            <a
              href="/contact-us"
              aria-current="page"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[15px] font-bold tracking-[0.2px] text-brand-navy border-b-2 border-brand-gold pb-1 whitespace-nowrap shrink-0"
            >
              Contact Us
            </a>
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
            <button
              type="button"
              onClick={() => navClick('blog')}
              className="text-left text-[15px] font-bold text-ink-muted py-1.5 cursor-pointer"
            >
              Blog
            </button>
            <a
              href="/contact-us"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left text-[15px] font-bold text-brand-navy py-1.5"
            >
              Contact Us
            </a>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* 1. Dark Navy Hero & Prominent Order Hotline */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pt-8 pb-16">
          <div className="rounded-[24px] bg-brand-navy text-brand-cream p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span
                role="status"
                className="self-start inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-red-bright text-white text-[12px] font-semibold tracking-[0.3px]"
              >
                <span className="inline-block w-2 h-2 rounded-full bg-brand-gold" />
                Direct Kitchen Desk • Live Service
              </span>
              <h1
                className="text-[28px] lg:text-[44px] leading-[34px] lg:leading-[50px] tracking-[-0.2px] lg:tracking-[-0.4px] font-bold text-brand-cream text-balance"
                style={{ fontFamily: 'var(--font-headline)' }}
              >
                Craving Something Now? Talk to the Kitchen.
              </h1>
              <p className="text-[18px] leading-7 text-brand-cream/90 max-w-xl">
                Call our order hotline for instant dispatch updates, custom party
                trays, or allergen checks—our kitchen lead picks up directly.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-[24px] bg-offers-dark-container border border-white/20 p-8 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-semibold tracking-[0.3px] text-brand-gold uppercase">
                  24/7 Order &amp; Dispatch Hotline
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-navy text-brand-gold text-[14px]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <span className="w-2 h-2 rounded-full bg-brand-gold" /> Live
                </span>
              </div>
              <a
                href="tel:+919833061890"
                className="text-[24px] lg:text-[36px] leading-[30px] lg:leading-[42px] font-semibold text-brand-cream hover:text-brand-gold transition-colors tabular-nums"
                style={{ fontFamily: 'var(--font-headline)' }}
              >
                9658374XXX
              </a>
              <p className="text-[14px] leading-5 tracking-[0.15px] text-brand-cream/80">
                Direct line to our Lower Parel pass for urgent orders, rider
                coordination, and bulk quotes.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href="tel:+919833061890"
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-full bg-brand-gold text-brand-navy text-[13px] font-semibold tracking-[0.25px] hover:bg-gold-hover transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Hotline</span>
                </a>
                <button
                  type="button"
                  onClick={scrollToEnquiryForm}
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-full border border-brand-cream/40 text-brand-cream text-[13px] font-semibold tracking-[0.25px] hover:bg-brand-cream/10 transition-colors cursor-pointer"
                >
                  Send Inquiry
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Operating Hours, Location Details & Customer Inquiry Form */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Hours & Location Details */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-[24px] bg-white border border-outline-soft p-8 shadow-sm flex flex-col gap-4">
              <div className="flex items-center gap-2 border-b border-outline-soft pb-2">
                <Clock className="w-5 h-5 text-brand-navy" aria-hidden="true" />
                <h2
                  className="text-[28px] leading-[34px] tracking-[-0.1px] font-semibold text-brand-navy"
                  style={{ fontFamily: 'var(--font-headline)' }}
                >
                  Operating Hours
                </h2>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 py-1.5 border-b border-outline-soft/50">
                  <span className="text-[16px] text-ink-primary">
                    Monday – Thursday
                  </span>
                  <span
                    className="text-[14px] text-brand-navy tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    11:00 AM – 11:30 PM
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 py-1.5 border-b border-outline-soft/50">
                  <span className="text-[16px] text-ink-primary">
                    Friday – Sunday
                  </span>
                  <span
                    className="text-[14px] text-brand-navy tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    11:00 AM – 01:00 AM
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 py-1.5">
                  <span className="text-[16px] text-ink-muted">
                    Last Kitchen Ticket
                  </span>
                  <span
                    className="text-[14px] text-brand-red tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    15 mins before close
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-[24px] bg-surface-container border border-outline-soft p-8 flex flex-col gap-4">
              <div className="flex items-center gap-2 border-b border-outline-soft pb-2">
                <Store className="w-5 h-5 text-brand-navy" aria-hidden="true" />
                <h2
                  className="text-[28px] leading-[34px] tracking-[-0.1px] font-semibold text-brand-navy"
                  style={{ fontFamily: 'var(--font-headline)' }}
                >
                  Kitchen &amp; Pickup Hub
                </h2>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-brand-navy mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[13px] font-semibold text-brand-navy">
                      The Crave Club — Lower Parel Kitchen
                    </p>
                    <p className="text-[14px] leading-5 text-ink-muted">
                      {KITCHEN_ADDRESS}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail
                    className="w-4 h-4 text-brand-navy mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[13px] font-semibold text-brand-navy">
                      Order &amp; Catering Desk
                    </p>
                    <a
                      href="mailto:craveclub.lowerparel@gmail.com"
                      className="text-[14px] text-brand-navy hover:underline"
                    >
                      craveclub.lowerparel@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShoppingBag
                    className="w-4 h-4 text-brand-navy mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[13px] font-semibold text-brand-navy">
                      Curbside Takeaway
                    </p>
                    <p className="text-[14px] leading-5 text-ink-muted">
                      10-minute express pickup bay available at Gate 2.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Customer Inquiry Form */}
          <div className="lg:col-span-7 rounded-[24px] bg-white border border-outline-soft p-8 shadow-sm">
            <form
              id="enquiry-form"
              onSubmit={handleSubmit}
              className="flex flex-col gap-6 scroll-mt-24"
            >
              <div className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold tracking-[0.3px] text-brand-red uppercase">
                  Fast Response • Under 15 Mins
                </span>
                <h2
                  className="text-[28px] leading-[34px] tracking-[-0.1px] font-semibold text-brand-navy"
                  style={{ fontFamily: 'var(--font-headline)' }}
                >
                  Send a Customer Inquiry
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold tracking-[0.25px] text-brand-navy">
                    Your Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-[12px] border border-outline-soft bg-white px-4 py-2.5 text-[16px] text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-gold"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold tracking-[0.25px] text-brand-navy">
                    Phone / WhatsApp
                  </span>
                  <div className="relative flex items-center">
                    <Phone
                      aria-hidden="true"
                      className="w-4 h-4 text-ink-muted absolute left-3 pointer-events-none"
                    />
                    <input
                      type="tel"
                      required
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98330 00000"
                      className="w-full rounded-[12px] border border-outline-soft bg-white pl-10 pr-4 py-2.5 text-[16px] text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-gold"
                    />
                  </div>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold tracking-[0.25px] text-brand-navy">
                    Email Address
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      aria-hidden="true"
                      className="w-4 h-4 text-ink-muted absolute left-3 pointer-events-none"
                    />
                    <input
                      type="email"
                      required
                      inputMode="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rohan.sobo@gmail.com"
                      className="w-full rounded-[12px] border border-outline-soft bg-white pl-10 pr-4 py-2.5 text-[16px] text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-gold"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[13px] font-semibold tracking-[0.25px] text-brand-navy">
                    Inquiry Topic
                  </span>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-[12px] border border-outline-soft bg-white px-4 py-2.5 text-[16px] text-ink-primary focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-gold"
                  >
                    <option>Live Order Support</option>
                    <option>Combo Deal Booking</option>
                    <option>Office / Party Catering</option>
                    <option>Dietary or Allergen Question</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold tracking-[0.25px] text-brand-navy">
                  Dishes, Delivery Area &amp; Notes
                </span>
                <textarea
                  rows={4}
                  required
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your order ID, combo selection, neighborhood, or dietary notes..."
                  className="w-full rounded-[12px] border border-outline-soft bg-white px-4 py-2.5 text-[16px] text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-gold"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-brand-gold text-brand-navy text-[15px] font-bold tracking-[0.2px] shadow-sm hover:bg-gold-hover transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Inquiry</span>
                </button>
                {inquirySubmitted && (
                  <p
                    role="status"
                    className="text-[13px] font-semibold tracking-[0.25px] text-brand-navy"
                  >
                    Inquiry received! Our kitchen desk will reply within 15
                    minutes.
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>

        {/* 3. Interactive Delivery Zone & Kitchen Map */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-16">
          <div className="rounded-[24px] bg-white border border-outline-soft p-8 shadow-sm flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-soft pb-6">
              <div className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold tracking-[0.25px] text-brand-red uppercase">
                  Interactive Coverage Map
                </span>
                <h2
                  className="text-[24px] lg:text-[36px] leading-[30px] lg:leading-[42px] tracking-[-0.15px] lg:tracking-[-0.25px] font-semibold text-brand-navy"
                  style={{ fontFamily: 'var(--font-headline)' }}
                >
                  Delivery Zones &amp; Dispatch ETAs
                </h2>
              </div>

              <div
                className="flex flex-wrap items-center gap-1"
                role="group"
                aria-label="Select delivery zone"
              >
                {DELIVERY_ZONES.map((zone) => {
                  const isActive = zone.id === selectedZoneId;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedZoneId(zone.id)}
                      className={`px-4 py-2 rounded-full text-[13px] font-semibold tracking-[0.25px] transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-brand-navy text-white'
                          : 'bg-surface-container text-brand-navy border border-outline-soft hover:bg-surface-low'
                      }`}
                    >
                      {zone.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Stylized Interactive Map Canvas */}
              <div className="lg:col-span-8 relative rounded-[24px] bg-brand-navy text-brand-cream min-h-[300px] overflow-hidden p-6 flex flex-col justify-between">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#F3D14E_1px,transparent_1px)] bg-[length:24px_24px]" />

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-offers-dark-container text-brand-gold text-[14px]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    <LocateFixed className="w-4 h-4" aria-hidden="true" />
                    South Mumbai Kitchen • Lower Parel, Mumbai
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-gold text-brand-navy text-[12px] font-semibold tracking-[0.3px] hover:bg-gold-hover transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copiedAddress ? 'Copied!' : 'Copy Address'}</span>
                  </button>
                </div>

                {/* Interactive Zone Nodes on Map */}
                <div className="relative z-10 my-auto grid grid-cols-2 sm:grid-cols-4 gap-4 py-6">
                  {DELIVERY_ZONES.map((zone) => {
                    const isActive = zone.id === selectedZoneId;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => setSelectedZoneId(zone.id)}
                        className={`text-left rounded-[16px] p-4 flex flex-col gap-1 transition-all cursor-pointer ${
                          isActive
                            ? 'bg-brand-gold text-brand-navy shadow-md'
                            : 'bg-offers-dark-container text-brand-cream border border-white/20 hover:border-brand-gold/60'
                        }`}
                      >
                        {isActive ? (
                          <Truck className="w-5 h-5" aria-hidden="true" />
                        ) : (
                          <MapPin
                            className="w-5 h-5 text-brand-gold"
                            aria-hidden="true"
                          />
                        )}
                        <span className="text-[13px] font-semibold tracking-[0.25px]">
                          {zone.label}
                        </span>
                        <span
                          className="text-[14px] opacity-80"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {zone.eta}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-brand-cream/80 text-[14px]">
                  <span>Thermal-sealed dispatch • 8 km radius</span>
                  <span
                    className="text-[14px] text-brand-gold"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    19.0048° N, 72.8273° E
                  </span>
                </div>
              </div>

              {/* Selected Zone Summary Card */}
              <div className="lg:col-span-4 rounded-[24px] bg-surface-container border border-outline-soft p-8 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-[12px] font-semibold tracking-[0.3px] text-brand-red uppercase">
                    Selected Delivery Zone
                  </span>
                  <h3
                    className="text-[28px] leading-[34px] tracking-[-0.1px] font-semibold text-brand-navy"
                    style={{ fontFamily: 'var(--font-headline)' }}
                  >
                    {selectedZone.label}
                  </h3>
                  <p className="text-[14px] leading-5 tracking-[0.15px] text-ink-muted">
                    Dispatched hot from our Kamala Mills cloud kitchen in Mumbai
                    in insulated kraft boxes.
                  </p>
                </div>
                <div className="flex flex-col gap-2 border-t border-outline-soft pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-ink-muted">
                      Estimated Arrival
                    </span>
                    <span
                      className="text-[14px] text-brand-navy font-bold"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {selectedZone.eta}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-ink-muted">
                      Kitchen Distance
                    </span>
                    <span
                      className="text-[14px] text-brand-navy"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {selectedZone.distance}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-ink-muted">
                      Delivery Fee
                    </span>
                    <span
                      className="text-[14px] text-brand-navy"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {selectedZone.fee}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FaqSection
          heading="Delivery Zones & Pickup FAQ"
          subtitle="Everything to know about Lower Parel delivery times, fees, and express takeaway."
          items={PAGE_SEO.contact.faqs}
          relatedLinks={PAGE_SEO.contact.relatedLinks}
          onNavigate={navClick}
          variant="light"
          displayFontVar="var(--font-headline)"
        />
      </main>

      {/* Footer */}
      <footer className="bg-brand-navy text-brand-cream border-t border-outline-soft">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              {!logoError ? (
                <img
                  src={CONTACT_LOGO_URL}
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
                style={{ fontFamily: 'var(--font-headline)' }}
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
              <a
                href="/"
                onClick={(e) => { e.preventDefault(); navClick('home'); }}
                className="text-left text-brand-cream hover:text-brand-gold"
              >
                Home
              </a>
              <a
                href="/menu"
                onClick={(e) => { e.preventDefault(); navClick('menu'); }}
                className="text-left text-brand-cream hover:text-brand-gold"
              >
                Menu
              </a>
              <a
                href="/offers-and-combos"
                onClick={(e) => { e.preventDefault(); navClick('offers'); }}
                className="text-left text-brand-cream hover:text-brand-gold"
              >
                Offers &amp; Combos
              </a>
              <a
                href="/about-us"
                onClick={(e) => { e.preventDefault(); navClick('about'); }}
                className="text-left text-brand-cream hover:text-brand-gold"
              >
                About Us
              </a>
              <a
                href="/blog"
                onClick={(e) => { e.preventDefault(); navClick('blog'); }}
                className="text-left text-brand-cream hover:text-brand-gold"
              >
                Blog
              </a>
              <a
                href="/contact-us"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left text-brand-cream hover:text-brand-gold"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2">
            <p className="text-[16px] font-bold text-brand-gold">
              Order Enquiries
            </p>
            <a
              href="mailto:craveclub.lowerparel@gmail.com"
              className="text-[14px] text-brand-cream hover:text-brand-gold break-all"
            >
              craveclub.lowerparel@gmail.com
            </a>
            <p className="text-[12px] leading-4 text-brand-cream/75">
              Bay 22, Kamala Mills Compound, Lower Parel, Mumbai 400013
            </p>
            <p className="text-[14px] text-brand-cream/80">
              © 2026 The Crave Club
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
