import { BRAND_LOGO_URL, HERO_IMAGE } from './kitchenData';
import {
  BLOG_COVER_STORY,
  BLOG_DISPATCHES,
  MENU_CHAPTERS,
  OFFERS_COMBOS,
  WEEKEND_DROP_OFFER,
  type PageRoute,
} from './pagesData';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RelatedLink {
  label: string;
  route: PageRoute;
  href: string;
}

export interface PageSeoConfig {
  route: PageRoute;
  path: string;
  title: string;
  description: string;
  schemaType: 'Restaurant' | 'Menu' | 'OfferCatalog' | 'AboutPage' | 'ContactPage' | 'Blog';
  faqs: FaqItem[];
  relatedLinks: RelatedLink[];
}

export const PRODUCTION_ORIGIN =
  'https://ais-pre-pojh4ak5fin6gw4ys6ekat-924505390653.asia-southeast1.run.app';

export const BUSINESS_INFO = {
  name: 'The Crave Club',
  alternateName: 'The Crave Club Cloud Kitchen',
  description:
    'Delivery-first cloud kitchen in Lower Parel, Mumbai serving fresh double smash burgers, sourdough sandwiches, loaded fries, garlic bread, 48-hour fermented stone-baked pizzas, bronze-die pastas, baked lasagna, cold brews, tiramisu, and fudge brownies.',
  streetAddress:
    'Bay 22, Kamala Mills Compound, Senapati Bapat Marg, Lower Parel',
  addressLocality: 'Mumbai',
  addressRegion: 'MH',
  postalCode: '400013',
  addressCountry: 'IN',
  email: 'craveclub.lowerparel@gmail.com',
  latitude: 19.0048,
  longitude: 72.8273,
  priceRange: '₹₹',
  foundingDate: '2023',
  servesCuisine: ['American', 'Italian', 'Burgers', 'Pizza', 'Pasta', 'Desserts'],
  areaServed: [
    'Lower Parel, Mumbai',
    'Worli Sea Face, Mumbai',
    'Prabhadevi, Mumbai',
    'Nariman Point, Mumbai',
  ],
};

export const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  menu: '/menu',
  offers: '/offers-and-combos',
  about: '/about-us',
  contact: '/contact-us',
  blog: '/blog',
};

const PATH_TO_ROUTE: Record<string, PageRoute> = {
  '/': 'home',
  '/home': 'home',
  '/menu': 'menu',
  '/offers-and-combos': 'offers',
  '/offers': 'offers',
  '/about-us': 'about',
  '/about': 'about',
  '/contact-us': 'contact',
  '/contact': 'contact',
  '/blog': 'blog',
};

const HASH_TO_ROUTE: Record<string, PageRoute> = {
  '#/': 'home',
  '#top': 'home',
  '#/menu': 'menu',
  '#menu-page': 'menu',
  '#/offers': 'offers',
  '#offers-page': 'offers',
  '#/offers-and-combos': 'offers',
  '#/about': 'about',
  '#about-page': 'about',
  '#/about-us': 'about',
  '#/blog': 'blog',
  '#blog-page': 'blog',
  '#/contact': 'contact',
  '#contact-page': 'contact',
  '#/contact-us': 'contact',
};

export function normalizePathname(pathname: string): string {
  const cleaned = pathname.toLowerCase().replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function resolveRouteFromLocation(): {
  route: PageRoute;
  needsRedirect: boolean;
  isNotFound: boolean;
} {
  if (typeof window === 'undefined') {
    return { route: 'home', needsRedirect: false, isNotFound: false };
  }

  const hash = window.location.hash.toLowerCase();
  if (hash && HASH_TO_ROUTE[hash]) {
    return { route: HASH_TO_ROUTE[hash], needsRedirect: true, isNotFound: false };
  }

  const normalizedPath = normalizePathname(window.location.pathname);
  const matched = PATH_TO_ROUTE[normalizedPath];
  if (matched) {
    const canonical = ROUTE_PATHS[matched];
    return {
      route: matched,
      needsRedirect: normalizedPath !== canonical,
      isNotFound: false,
    };
  }

  return { route: 'home', needsRedirect: false, isNotFound: true };
}

function getCanonicalOrigin(): string {
  if (typeof window !== 'undefined' && window.location.protocol === 'https:') {
    return window.location.origin;
  }
  return PRODUCTION_ORIGIN;
}

export const PAGE_SEO: Record<PageRoute, PageSeoConfig> = {
  home: {
    route: 'home',
    path: '/',
    title: 'The Crave Club | Cloud Kitchen Burgers, Pizza & Pasta',
    description:
      'Order fresh smash burgers, stone-baked pizzas, loaded fries, creamy pasta, and tiramisu from The Crave Club cloud kitchen in Mumbai. Explore our menu today.',
    schemaType: 'Restaurant',
    faqs: [
      {
        question: 'What kind of food does The Crave Club serve?',
        answer:
          'We are a delivery-first cloud kitchen serving double smash burgers, sourdough sandwiches, loaded fries, garlic bread, 48-hour fermented stone-baked pizzas, bronze-die pastas, baked lasagna, cold brews, tiramisu, and fudge brownies.',
      },
      {
        question: 'How do I place an order enquiry with The Crave Club?',
        answer:
          'Add your favourite dishes or combo boxes to your enquiry list and submit the email enquiry form. Our kitchen desk confirms availability, prep time, and delivery details within 15 minutes during service hours.',
      },
      {
        question: 'What are The Crave Club kitchen hours?',
        answer:
          'Our kitchen operates daily from 11:00 AM to 11:30 PM on weekdays, with extended late-night service until 1:00 AM on Friday through Sunday for cravings and group orders.',
      },
    ],
    relatedLinks: [
      { label: 'Explore Our Food Menu', route: 'menu', href: '/menu' },
      { label: 'Discover Our Latest Offers', route: 'offers', href: '/offers-and-combos' },
      { label: 'Learn About Crave Club', route: 'about', href: '/about-us' },
    ],
  },
  menu: {
    route: 'menu',
    path: '/menu',
    title: 'Cloud Kitchen Menu: Burgers & Pizza | The Crave Club',
    description:
      'Explore The Crave Club menu featuring 20 handcrafted dishes across burgers, sandwiches, loaded fries, stone-baked pizza, pasta, and desserts. Order fresh today.',
    schemaType: 'Menu',
    faqs: [
      {
        question: 'Do you have vegetarian options on the menu?',
        answer:
          'Yes. Use the Vegetarian filter at the top of the menu to view meat-free picks including the Pesto Mozzarella Panini, Cheddar Bomb Loaded Fries, Burrata Margherita Pie, Truffle Garlic Penne Alfredo, Spinach & Ricotta Bake, and desserts.',
      },
      {
        question: 'Are dishes cooked fresh to order?',
        answer:
          'Every burger patty is smashed to order on a 450°F flat-top, pizza dough is stretched fresh after 48-hour cold fermentation, and loaded fries are double-fried right before packing.',
      },
      {
        question: 'Can I filter spicy dishes or chef recommendations?',
        answer:
          'Yes. You can search by dish name or ingredient and toggle between All Dishes, Vegetarian, Spicy, and Chef’s Pick across all 10 menu chapters.',
      },
    ],
    relatedLinks: [
      { label: 'Discover Our Latest Offers', route: 'offers', href: '/offers-and-combos' },
      { label: 'Read Our Food Stories', route: 'blog', href: '/blog' },
      { label: 'Get in Touch With Us', route: 'contact', href: '/contact-us' },
    ],
  },
  offers: {
    route: 'offers',
    path: '/offers-and-combos',
    title: 'Food Combo Deals & Offers in Mumbai | The Crave Club',
    description:
      'Save on meal combos for solo lunches, date nights, families, and office parties at The Crave Club. Use promo codes CRAVE20 or LUNCH15 and enquire online today.',
    schemaType: 'OfferCatalog',
    faqs: [
      {
        question: 'How do I apply a promo code like CRAVE20 or LUNCH15?',
        answer:
          'Click any promo code on this page to copy it, add your chosen combo box to your enquiry list, and mention the code inside your email enquiry notes so our kitchen desk applies the perk.',
      },
      {
        question: 'Do you offer combo boxes for office lunches or house parties?',
        answer:
          'Yes. Our Office & Party Spread serves 6 to 8 guests with smash burgers, stone-baked pizzas, large loaded fries, garlic bread, and assorted desserts, saving 25% compared to individual items.',
      },
      {
        question: 'When is the Late-Night Fries & Brownie Drop available?',
        answer:
          'The ₹699 weekend drop runs every Friday through Sunday from 7:00 PM to 11:30 PM, featuring Peri-Peri Smash Fries, two Biscoff Swirl Blondie Brownies, and two Sparkling Blood Orange Fizzes.',
      },
    ],
    relatedLinks: [
      { label: 'Explore Our Food Menu', route: 'menu', href: '/menu' },
      { label: 'Learn About Crave Club', route: 'about', href: '/about-us' },
      { label: 'Get in Touch With Us', route: 'contact', href: '/contact-us' },
    ],
  },
  about: {
    route: 'about',
    path: '/about-us',
    title: 'About The Crave Club | Craft Cloud Kitchen in Mumbai',
    description:
      'Meet the chefs behind The Crave Club, our 48-hour cold-fermented pizza dough, 450°F smash burgers, and delivery-first kitchen standards. Read our story today.',
    schemaType: 'AboutPage',
    faqs: [
      {
        question: 'What makes The Crave Club different from a regular takeaway kitchen?',
        answer:
          'We design every recipe and package specifically for travel—using 48-hour cold-fermented dough, vented fry boxes, separate sauce cups, and tamper-sealed thermal sleeves so food arrives crisp and hot.',
      },
      {
        question: 'Where are your sauces and dough made?',
        answer:
          'All sauces, roasted garlic confit butter, cold-fermented pizza dough balls, and layered tiramisu trays are prepared in small batches inside our Lower Parel kitchen each morning.',
      },
      {
        question: 'Who leads The Crave Club kitchen team?',
        answer:
          'Executive Chef Aarav Mehta oversees the menu and griddle craft, Head Pastry Chef Nadia Kapoor leads desserts and beverages, and Operations Lead Rohan Deshmukh manages packaging and dispatch.',
      },
    ],
    relatedLinks: [
      { label: 'Explore Our Food Menu', route: 'menu', href: '/menu' },
      { label: 'Get in Touch With Us', route: 'contact', href: '/contact-us' },
      { label: 'Read Our Food Stories', route: 'blog', href: '/blog' },
    ],
  },
  contact: {
    route: 'contact',
    path: '/contact-us',
    title: 'Contact The Crave Club | Lower Parel Delivery & Help',
    description:
      'Call our Lower Parel kitchen desk, check Mumbai delivery zones and ETAs, or send catering and order enquiries directly. Reach The Crave Club team right now.',
    schemaType: 'ContactPage',
    faqs: [
      {
        question: 'Which Mumbai areas does The Crave Club deliver to?',
        answer:
          'We deliver within an 8 km radius from our Kamala Mills hub in Lower Parel, covering Lower Parel (14 mins), Worli Sea Face (18 mins), Prabhadevi (21 mins), and Nariman Point (28 mins).',
      },
      {
        question: 'Is free delivery available?',
        answer:
          'Yes. Delivery is free on orders over ₹499 to Lower Parel and Worli Sea Face, with a ₹30 flat fee for Prabhadevi and ₹40 flat fee for Nariman Point.',
      },
      {
        question: 'Can I pick up my order directly from the Lower Parel kitchen?',
        answer:
          'Yes. Express 10-minute curbside takeaway pickup is available at Gate 2, Bay 22, Kamala Mills Compound, Lower Parel, Mumbai 400013.',
      },
    ],
    relatedLinks: [
      { label: 'Explore Our Food Menu', route: 'menu', href: '/menu' },
      { label: 'Discover Our Latest Offers', route: 'offers', href: '/offers-and-combos' },
      { label: 'Learn About Crave Club', route: 'about', href: '/about-us' },
    ],
  },
  blog: {
    route: 'blog',
    path: '/blog',
    title: 'Food Blog & Kitchen Stories | The Crave Club Journal',
    description:
      'Read The Crave Club blog for smash burger craft, crispy fries packaging notes, pizza fermentation tips, and pairing guides straight from our chefs. Dive in now.',
    schemaType: 'Blog',
    faqs: [
      {
        question: 'What is the best way to reheat pizza and loaded fries at home?',
        answer:
          'Re-crisp loaded fries and garlic bread in an air fryer at 375°F for 3 minutes, and warm leftover stone-baked pizza slices in a covered cast-iron skillet over medium-low heat for 4 minutes.',
      },
      {
        question: 'Why does The Crave Club cold-ferment pizza dough for 48 hours?',
        answer:
          'Slow fermentation in the walk-in cooler develops deeper flavour and airy gluten structure, resulting in blistered edges that stay crisp from our deck oven to your table.',
      },
      {
        question: 'What does the Weekly Crave Dispatch newsletter include?',
        answer:
          'One concise email each week covering weekend flash combos, limited dessert batches, sauce notes, and behind-the-scenes recipes from our kitchen team.',
      },
    ],
    relatedLinks: [
      { label: 'Explore Our Food Menu', route: 'menu', href: '/menu' },
      { label: 'Discover Our Latest Offers', route: 'offers', href: '/offers-and-combos' },
      { label: 'Learn About Crave Club', route: 'about', href: '/about-us' },
    ],
  },
};

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applyNotFoundSeo(): void {
  if (typeof document === 'undefined') return;
  document.title = 'Page Not Found (404) | The Crave Club';
  upsertMeta('meta[name="robots"]', {
    name: 'robots',
    content: 'noindex, nofollow',
  });
  const canonical = document.head.querySelector('link[rel="canonical"]');
  if (canonical) {
    canonical.remove();
  }
  const jsonLd = document.getElementById('crave-club-jsonld');
  if (jsonLd) {
    jsonLd.remove();
  }
}

export function applySeoForRoute(route: PageRoute): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const config = PAGE_SEO[route];
  const origin = getCanonicalOrigin();
  const canonicalUrl = `${origin}${config.path}`;

  document.title = config.title;

  upsertMeta('meta[name="robots"]', {
    name: 'robots',
    content: 'index, follow',
  });
  upsertMeta('meta[name="description"]', {
    name: 'description',
    content: config.description,
  });
  upsertMeta('meta[property="og:type"]', {
    property: 'og:type',
    content: 'website',
  });
  upsertMeta('meta[property="og:site_name"]', {
    property: 'og:site_name',
    content: 'The Crave Club',
  });
  upsertMeta('meta[property="og:title"]', {
    property: 'og:title',
    content: config.title,
  });
  upsertMeta('meta[property="og:description"]', {
    property: 'og:description',
    content: config.description,
  });
  const ogImageMap: Record<PageRoute, { path: string; alt: string }> = {
    home: {
      path: '/src/assets/images/crave-club-hero-feast.webp',
      alt: 'The Crave Club feast with smash burgers, pepperoni pizza, loaded fries, and pasta',
    },
    menu: {
      path: '/src/assets/images/freshly-baked-pepperoni-pizza.webp',
      alt: 'Stone-baked pepperoni pizza from The Crave Club cloud kitchen menu',
    },
    offers: {
      path: '/src/assets/images/offers_combo_hero_1797907623263.jpg',
      alt: 'The Crave Club combo meal spread featuring burgers, pizza, loaded fries, pasta, and desserts',
    },
    about: {
      path: '/src/assets/images/crave-club-hero-feast.webp',
      alt: 'The Crave Club craft kitchen spread in Lower Parel, Mumbai',
    },
    contact: {
      path: '/src/assets/images/crave-club-hero-feast.webp',
      alt: 'The Crave Club Lower Parel kitchen contact and delivery zones',
    },
    blog: {
      path: '/src/assets/images/double-smash-burger.webp',
      alt: 'Double smash burger with caramelized lace edges from The Crave Club journal',
    },
  };
  const ogImg = ogImageMap[route];
  const ogImgUrl = `${origin}${ogImg.path}`;

  upsertMeta('meta[property="og:url"]', {
    property: 'og:url',
    content: canonicalUrl,
  });
  upsertMeta('meta[property="og:image"]', {
    property: 'og:image',
    content: ogImgUrl,
  });
  upsertMeta('meta[property="og:image:alt"]', {
    property: 'og:image:alt',
    content: ogImg.alt,
  });
  upsertMeta('meta[name="twitter:card"]', {
    name: 'twitter:card',
    content: 'summary_large_image',
  });
  upsertMeta('meta[name="twitter:title"]', {
    name: 'twitter:title',
    content: config.title,
  });
  upsertMeta('meta[name="twitter:description"]', {
    name: 'twitter:description',
    content: config.description,
  });
  upsertMeta('meta[name="twitter:image"]', {
    name: 'twitter:image',
    content: ogImgUrl,
  });

  upsertLink('canonical', canonicalUrl);

  const jsonLdPayload = buildJsonLdForRoute(route, origin, canonicalUrl);
  const jsonLdId = 'crave-club-jsonld';
  let script = document.getElementById(jsonLdId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = jsonLdId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(jsonLdPayload);
}

export function buildJsonLdForRoute(
  route: PageRoute,
  origin: string,
  canonicalUrl: string
): Record<string, unknown> {
  const config = PAGE_SEO[route];
  const restaurantId = `${origin}/#restaurant`;
  const postalAddress = {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS_INFO.streetAddress,
    addressLocality: BUSINESS_INFO.addressLocality,
    addressRegion: BUSINESS_INFO.addressRegion,
    postalCode: BUSINESS_INFO.postalCode,
    addressCountry: BUSINESS_INFO.addressCountry,
  };

  const fullRestaurantNode = {
    '@type': 'Restaurant',
    '@id': restaurantId,
    name: BUSINESS_INFO.name,
    alternateName: BUSINESS_INFO.alternateName,
    url: `${origin}/`,
    logo: `${origin}${BRAND_LOGO_URL}`,
    image: HERO_IMAGE,
    description: BUSINESS_INFO.description,
    servesCuisine: BUSINESS_INFO.servesCuisine,
    priceRange: BUSINESS_INFO.priceRange,
    foundingDate: BUSINESS_INFO.foundingDate,
    hasMenu: `${origin}/menu`,
    email: BUSINESS_INFO.email,
    address: postalAddress,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS_INFO.latitude,
      longitude: BUSINESS_INFO.longitude,
    },
    areaServed: BUSINESS_INFO.areaServed.map((place) => ({
      '@type': 'Place',
      name: place,
    })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '11:00',
        closes: '23:30',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Friday', 'Saturday', 'Sunday'],
        opens: '11:00',
        closes: '01:00',
      },
    ],
  };

  const faqNode = {
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    mainEntity: config.faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  let graph: Record<string, unknown>[];

  switch (route) {
    case 'home':
      graph = [
        fullRestaurantNode,
        {
          '@type': 'WebSite',
          '@id': `${origin}/#website`,
          name: BUSINESS_INFO.name,
          url: `${origin}/`,
          publisher: { '@id': restaurantId },
        },
        faqNode,
      ];
      break;

    case 'menu': {
      const productNodes = MENU_CHAPTERS.flatMap((chapter) =>
        chapter.dishes.map((dish) => ({
          '@type': 'Product',
          '@id': `${origin}/menu#${dish.id}`,
          name: dish.name,
          description: dish.description,
          image: chapter.image,
          category: dish.category,
          brand: {
            '@type': 'Brand',
            name: BUSINESS_INFO.name,
          },
          offers: {
            '@type': 'Offer',
            url: `${origin}/menu`,
            price: String(dish.price),
            priceCurrency: 'INR',
            availability: 'https://schema.org/MadeToOrder',
            seller: {
              '@type': 'Organization',
              name: BUSINESS_INFO.name,
            },
          },
        }))
      );

      graph = [
        {
          '@type': 'Menu',
          '@id': `${origin}/menu#menu`,
          name: 'The Crave Club Menu',
          url: canonicalUrl,
          inLanguage: 'en-IN',
          hasMenuSection: MENU_CHAPTERS.map((chapter) => ({
            '@type': 'MenuSection',
            name: chapter.category,
            hasMenuItem: chapter.dishes.map((dish) => ({
              '@type': 'MenuItem',
              name: dish.name,
              description: dish.description,
              image: chapter.image,
              offers: {
                '@type': 'Offer',
                price: String(dish.price),
                priceCurrency: 'INR',
                availability: 'https://schema.org/MadeToOrder',
              },
            })),
          })),
        },
        ...productNodes,
        faqNode,
      ];
      break;
    }

    case 'offers': {
      const allCombos = [...OFFERS_COMBOS, WEEKEND_DROP_OFFER];
      const comboProducts = allCombos.map((combo) => ({
        '@type': 'Product',
        '@id': `${origin}/offers-and-combos#${combo.id}`,
        name: combo.name,
        description: combo.description,
        image: combo.image,
        category: 'Meal Combo',
        brand: {
          '@type': 'Brand',
          name: BUSINESS_INFO.name,
        },
        offers: {
          '@type': 'Offer',
          url: canonicalUrl,
          price: String(combo.price),
          priceCurrency: 'INR',
          availability: 'https://schema.org/MadeToOrder',
          seller: {
            '@type': 'Organization',
            name: BUSINESS_INFO.name,
          },
        },
      }));

      graph = [
        {
          '@type': 'OfferCatalog',
          '@id': `${origin}/offers-and-combos#catalog`,
          name: 'The Crave Club Offers & Combos',
          url: canonicalUrl,
          itemListElement: allCombos.map((combo) => ({
            '@type': 'Offer',
            name: combo.name,
            description: combo.description,
            price: String(combo.price),
            priceCurrency: 'INR',
            availability: 'https://schema.org/MadeToOrder',
            itemOffered: { '@id': `${origin}/offers-and-combos#${combo.id}` },
          })),
        },
        ...comboProducts,
        faqNode,
      ];
      break;
    }

    case 'about':
      graph = [
        {
          '@type': 'AboutPage',
          '@id': `${origin}/about-us#webpage`,
          name: config.title,
          description: config.description,
          url: canonicalUrl,
          mainEntity: { '@id': restaurantId },
        },
        {
          '@type': 'Restaurant',
          '@id': restaurantId,
          name: BUSINESS_INFO.name,
          url: `${origin}/`,
          logo: `${origin}${BRAND_LOGO_URL}`,
          foundingDate: BUSINESS_INFO.foundingDate,
          address: postalAddress,
          employee: [
            {
              '@type': 'Person',
              name: 'Chef Aarav Mehta',
              jobTitle: 'Culinary Director',
            },
            {
              '@type': 'Person',
              name: 'Nadia Kapoor',
              jobTitle: 'Pastry & Cold Brew',
            },
            {
              '@type': 'Person',
              name: 'Rohan Deshmukh',
              jobTitle: 'Dispatch & Concierge',
            },
          ],
        },
        faqNode,
      ];
      break;

    case 'contact':
      graph = [
        {
          '@type': 'ContactPage',
          '@id': `${origin}/contact-us#webpage`,
          name: config.title,
          description: config.description,
          url: canonicalUrl,
          mainEntity: { '@id': restaurantId },
        },
        fullRestaurantNode,
        faqNode,
      ];
      break;

    case 'blog':
      graph = [
        {
          '@type': 'Blog',
          '@id': `${origin}/blog#blog`,
          name: 'The Crave Journal',
          description: config.description,
          url: canonicalUrl,
          publisher: {
            '@type': 'Organization',
            '@id': restaurantId,
            name: BUSINESS_INFO.name,
            logo: {
              '@type': 'ImageObject',
              url: `${origin}${BRAND_LOGO_URL}`,
            },
          },
          blogPost: [
            {
              '@type': 'BlogPosting',
              '@id': `${origin}/blog#${BLOG_COVER_STORY.id}`,
              headline: BLOG_COVER_STORY.title,
              description: BLOG_COVER_STORY.excerpt,
              image: BLOG_COVER_STORY.image,
              datePublished: BLOG_COVER_STORY.datePublished,
              articleSection: BLOG_COVER_STORY.category,
              author: {
                '@type': 'Person',
                name: BLOG_COVER_STORY.author,
              },
              publisher: {
                '@type': 'Organization',
                name: BUSINESS_INFO.name,
              },
            },
            ...BLOG_DISPATCHES.map((post) => ({
              '@type': 'BlogPosting',
              '@id': `${origin}/blog#${post.id}`,
              headline: post.title,
              description: post.excerpt,
              image: post.image,
              articleSection: post.badgeLabel,
              author: {
                '@type': 'Person',
                name: post.author,
              },
              publisher: {
                '@type': 'Organization',
                name: BUSINESS_INFO.name,
              },
            })),
          ],
        },
        faqNode,
      ];
      break;
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
