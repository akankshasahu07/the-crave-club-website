import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import {
  COMBO_OFFERS,
  INITIAL_ENQUIRY_ITEMS,
  MENU_DISHES,
  type ComboOffer,
  type MenuCategory,
  type MenuDish,
} from './data/kitchenData';
import {
  ALL_EDITORIAL_DISHES,
  OFFERS_COMBOS,
  WEEKEND_DROP_OFFER,
  type PageRoute,
} from './data/pagesData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { OffersSection } from './components/OffersSection';
import { AboutSection } from './components/AboutSection';
import { BlogSection } from './components/BlogSection';
import { EnquirySection, type EnquiryItem } from './components/EnquirySection';
import { EnquiryDrawer } from './components/EnquiryDrawer';
import { Footer } from './components/Footer';
const MenuPage = lazy(() =>
  import('./pages/MenuPage').then((m) => ({ default: m.MenuPage }))
);
const OffersPage = lazy(() =>
  import('./pages/OffersPage').then((m) => ({ default: m.OffersPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const BlogPage = lazy(() =>
  import('./pages/BlogPage').then((m) => ({ default: m.BlogPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);
import { FaqSection } from './components/FaqSection';
import {
  applyNotFoundSeo,
  applySeoForRoute,
  PAGE_SEO,
  resolveRouteFromLocation,
  ROUTE_PATHS,
} from './data/seoData';

const STORAGE_KEY = 'crave-club-enquiry-v1';

const CATALOG_PRICE_BY_ID = new Map<string, number>([
  ...MENU_DISHES.map((dish): [string, number] => [dish.id, dish.price]),
  ...COMBO_OFFERS.map((combo): [string, number] => [combo.id, combo.price]),
  ...ALL_EDITORIAL_DISHES.map((dish): [string, number] => [dish.id, dish.price]),
  ...OFFERS_COMBOS.map((combo): [string, number] => [combo.id, combo.price]),
  [WEEKEND_DROP_OFFER.id, WEEKEND_DROP_OFFER.price],
]);

function readRouteFromUrl(): PageRoute {
  return resolveRouteFromLocation().route;
}

function loadInitialItems(): EnquiryItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_ENQUIRY_ITEMS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed
        .filter(
          (item): item is EnquiryItem =>
            typeof item?.id === 'string' &&
            typeof item?.name === 'string' &&
            typeof item?.price === 'number' &&
            typeof item?.quantity === 'number' &&
            item.quantity > 0
        )
        .map((item) => ({
          ...item,
          price: CATALOG_PRICE_BY_ID.get(item.id) ?? item.price,
        }));
    }
  } catch {
    // Fallback to initial seeded dishes when storage is unavailable
  }
  return INITIAL_ENQUIRY_ITEMS;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(readRouteFromUrl);
  const [isNotFound, setIsNotFound] = useState<boolean>(
    () => resolveRouteFromLocation().isNotFound
  );
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');
  const [enquiryItems, setEnquiryItems] = useState<EnquiryItem[]>(loadInitialItems);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(enquiryItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [enquiryItems]);

  useEffect(() => {
    const resolved = resolveRouteFromLocation();
    if (resolved.needsRedirect) {
      const targetPath = ROUTE_PATHS[resolved.route];
      window.history.replaceState({}, '', targetPath);
    }
    setIsNotFound(resolved.isNotFound);

    const handlePopState = () => {
      const next = resolveRouteFromLocation();
      if (next.needsRedirect) {
        window.history.replaceState({}, '', ROUTE_PATHS[next.route]);
      }
      setCurrentPage(next.route);
      setIsNotFound(next.isNotFound);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (isNotFound) {
      applyNotFoundSeo();
    } else {
      applySeoForRoute(currentPage);
    }
  }, [currentPage, isNotFound]);

  useEffect(() => {
    if (currentPage !== 'home') return;

    const sectionIds = ['top'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentPage]);

  const handleNavigate = useCallback((page: PageRoute, sectionId?: string) => {
    const targetPath = ROUTE_PATHS[page];
    const hashPart = sectionId ? `#${sectionId}` : '';
    const nextUrl = `${targetPath}${hashPart}`;

    if (
      window.location.pathname !== targetPath ||
      window.location.hash !== hashPart
    ) {
      window.history.pushState({}, '', nextUrl);
    }
    setIsNotFound(false);
    setCurrentPage(page);

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }
    toastTimer.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const addItem = useCallback(
    (id: string, name: string, price: number) => {
      setEnquiryItems((prev) => {
        const existing = prev.find((item) => item.id === id);
        if (existing) {
          return prev.map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [...prev, { id, name, price, quantity: 1 }];
      });
      showToast(`Added ${name} to enquiry`);
    },
    [showToast]
  );

  const handleAddDish = useCallback(
    (dish: MenuDish) => {
      addItem(dish.id, dish.name, dish.price);
    },
    [addItem]
  );

  const handleAddCombo = useCallback(
    (combo: ComboOffer) => {
      addItem(combo.id, combo.enquiryName, combo.price);
    },
    [addItem]
  );

  const handleAddHouseFavorite = useCallback(() => {
    const burger = MENU_DISHES.find((d) => d.id === 'double-smash-classic');
    const fries = MENU_DISHES.find((d) => d.id === 'cheddar-bomb-loaded-fries');
    const drink = MENU_DISHES.find((d) => d.id === 'cold-brew-vanilla-cream');
    const toAdd = [burger, fries, drink].filter((d): d is MenuDish => Boolean(d));
    if (toAdd.length === 0) return;

    setEnquiryItems((prev) => {
      const next = [...prev];
      for (const dish of toAdd) {
        const existingIdx = next.findIndex((i) => i.id === dish.id);
        if (existingIdx >= 0) {
          next[existingIdx] = {
            ...next[existingIdx],
            quantity: next[existingIdx].quantity + 1,
          };
        } else {
          next.push({ id: dish.id, name: dish.name, price: dish.price, quantity: 1 });
        }
      }
      return next;
    });
    showToast("Added Tonight's House Favorite bundle");
  }, [showToast]);

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setEnquiryItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setEnquiryItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleClearItems = useCallback(() => {
    setEnquiryItems([]);
  }, []);

  const totalItems = useMemo(
    () => enquiryItems.reduce((sum, item) => sum + item.quantity, 0),
    [enquiryItems]
  );

  const enquiryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of enquiryItems) {
      map[item.id] = item.quantity;
    }
    return map;
  }, [enquiryItems]);

  const pageFallback = (
    <div className="min-h-screen flex items-center justify-center bg-surface-canvas text-brand-navy">
      <p className="text-sm font-semibold tracking-wide">Loading The Crave Club…</p>
    </div>
  );

  return (
    <>
      <Suspense fallback={pageFallback}>
      {isNotFound ? (
        <NotFoundPage onNavigate={handleNavigate} />
      ) : currentPage === 'menu' ? (
        <MenuPage
          totalItems={totalItems}
          enquiryItems={enquiryItems}
          onAddItem={addItem}
          onOpenDrawer={() => setDrawerOpen(true)}
          onNavigate={handleNavigate}
        />
      ) : currentPage === 'offers' ? (
        <OffersPage
          totalItems={totalItems}
          enquiryItems={enquiryItems}
          onAddItem={addItem}
          onOpenDrawer={() => setDrawerOpen(true)}
          onNavigate={handleNavigate}
          onShowToast={showToast}
        />
      ) : currentPage === 'about' ? (
        <AboutPage
          totalItems={totalItems}
          onOpenDrawer={() => setDrawerOpen(true)}
          onNavigate={handleNavigate}
        />
      ) : currentPage === 'blog' ? (
        <BlogPage
          totalItems={totalItems}
          onOpenDrawer={() => setDrawerOpen(true)}
          onNavigate={handleNavigate}
        />
      ) : currentPage === 'contact' ? (
        <ContactPage
          totalItems={totalItems}
          onOpenDrawer={() => setDrawerOpen(true)}
          onNavigate={handleNavigate}
        />
      ) : (
        <div className="min-h-screen flex flex-col bg-surface-canvas text-ink-primary">
          <Header
            totalItems={totalItems}
            activeSection={activeSection}
            onOpenDrawer={() => setDrawerOpen(true)}
            onNavigate={handleNavigate}
          />

          <main className="flex-1">
            <HeroSection
              onAddHouseFavorite={handleAddHouseFavorite}
              onExploreMenu={() => handleNavigate('menu')}
            />

            <MenuSection
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onAddDish={handleAddDish}
              enquiryCounts={enquiryCounts}
            />

            <OffersSection onAddCombo={handleAddCombo} />

            <AboutSection />

            <BlogSection onAddDish={handleAddDish} />

            <EnquirySection
              items={enquiryItems}
              onUpdateQty={handleUpdateQty}
              onRemoveItem={handleRemoveItem}
              onClearItems={handleClearItems}
            />

            <FaqSection
              heading="Ordering & Kitchen Questions"
              subtitle="Quick answers about The Crave Club menu, delivery times, and email enquiries."
              items={PAGE_SEO.home.faqs}
              relatedLinks={PAGE_SEO.home.relatedLinks}
              onNavigate={handleNavigate}
              variant="light"
            />
          </main>

          <Footer onNavigate={handleNavigate} />
        </div>
      )}
      </Suspense>

      <EnquiryDrawer
        open={drawerOpen}
        items={enquiryItems}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearItems={handleClearItems}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-brand-navy text-brand-cream text-sm font-semibold shadow-lg border border-brand-gold/40"
        >
          <Check className="w-4 h-4 text-brand-gold shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
