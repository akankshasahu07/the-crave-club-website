import fs from 'fs';
import path from 'path';

export interface StaticSeoRoute {
  key: 'home' | 'menu' | 'offers' | 'about' | 'contact' | 'blog';
  routePath: string;
  outFiles: string[]; // relative to dist/
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
  ogImageType: string;
  ogImageWidth: number;
  ogImageHeight: number;
  h1: string;
  lead: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
  faqs: Array<{ question: string; answer: string }>;
  related: Array<{ href: string; label: string }>;
}

export const DEFAULT_ORIGIN =
  'https://ais-pre-pojh4ak5fin6gw4ys6ekat-924505390653.asia-southeast1.run.app';

const BUSINESS = {
  name: 'The Crave Club',
  alternateName: 'The Crave Club Cloud Kitchen',
  email: 'craveclub.lowerparel@gmail.com',
  streetAddress:
    'Bay 22, Kamala Mills Compound, Senapati Bapat Marg, Lower Parel',
  addressLocality: 'Mumbai',
  addressRegion: 'MH',
  postalCode: '400013',
  addressCountry: 'IN',
  latitude: 19.0048,
  longitude: 72.8273,
  priceRange: '₹₹',
  foundingDate: '2023',
};

const NAV_LINKS: Array<{ href: string; label: string }> = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/offers-and-combos', label: 'Offers & Combos' },
  { href: '/about-us', label: 'About Us' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact-us', label: 'Contact Us' },
];

export const STATIC_SEO_ROUTES: StaticSeoRoute[] = [
  {
    key: 'home',
    routePath: '/',
    outFiles: ['index.html'],
    title: 'The Crave Club | Cloud Kitchen Burgers, Pizza & Pasta',
    description:
      'Order fresh smash burgers, stone-baked pizzas, loaded fries, creamy pasta, and tiramisu from The Crave Club cloud kitchen in Mumbai. Explore our menu today.',
    ogImage: '/src/assets/images/crave-club-hero-feast.webp',
    ogImageAlt: 'The Crave Club feast with smash burgers, pepperoni pizza, loaded fries, and pasta',
    ogImageType: 'image/webp',
    ogImageWidth: 960,
    ogImageHeight: 536,
    h1: 'Good Food. Great Mood. Crafted Fresh to Travel.',
    lead: 'The Crave Club is a delivery-first cloud kitchen at Bay 22, Kamala Mills Compound in Lower Parel, Mumbai. We serve double-seared smash burgers, toasted sourdough sandwiches, crispy double-fried loaded fries, roasted garlic bread, 48-hour cold-fermented stone-baked pizzas, bronze-die pastas, baked lasagna, cold brews, tiramisu, and fudge brownies.',
    sections: [
      {
        heading: 'Signature Dishes Across 10 Crave Categories',
        paragraphs: [
          'Our kitchen prepares every dish fresh to order so textures arrive crisp and warm. Fan favourites include the Double Smash Classic with two seared patties, aged cheddar, crisp pickles, and smoky club sauce on toasted brioche; the Firehouse Pepperoni Pie baked on 48-hour fermented dough with crushed San Marzano tomatoes and hot honey; and our Cheddar Bomb Loaded Fries smothered in warm aged cheddar sauce and chipotle mayo.',
          'For pasta and sandwich lovers, we offer Truffle Garlic Penne Alfredo with roasted garlic cream and aged parmigiano, the Crispy Chicken Club Melt on toasted sourdough with buttermilk-fried chicken and provolone, Seven-Layer Baked Lasagna, and Espresso Mascarpone Tiramisu paired with 18-hour cold brew.',
        ],
      },
      {
        heading: 'Curated Combos & Direct Email Order Enquiries',
        paragraphs: [
          'Planning a date night, weekend feast, or office lunch? Bundle favourites through The Crave Box for Two or our Italian Comfort Night spread to save up to 25%. Add dishes or combo boxes to your enquiry list and reach our kitchen desk at craveclub.lowerparel@gmail.com for prep time and delivery confirmation within 15 minutes during service hours.',
          'We deliver across Lower Parel, Worli Sea Face, Prabhadevi, and Nariman Point from Monday to Thursday (11:00 AM – 11:30 PM) and Friday through Sunday (11:00 AM – 1:00 AM).',
        ],
      },
    ],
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
    related: [
      { href: '/menu', label: 'Explore Our Food Menu' },
      { href: '/offers-and-combos', label: 'Discover Our Latest Offers' },
      { href: '/about-us', label: 'Learn About Crave Club' },
      { href: '/blog', label: 'Read Our Food Stories' },
      { href: '/contact-us', label: 'Get in Touch With Us' },
    ],
  },
  {
    key: 'menu',
    routePath: '/menu',
    outFiles: ['_seo/menu.html', 'menu/index.html'],
    title: 'Cloud Kitchen Menu: Burgers & Pizza | The Crave Club',
    description:
      'Explore The Crave Club menu featuring 20 handcrafted dishes across burgers, sandwiches, loaded fries, stone-baked pizza, pasta, and desserts. Order fresh today.',
    ogImage: '/src/assets/images/freshly-baked-pepperoni-pizza.webp',
    ogImageAlt: 'Stone-baked pepperoni pizza from The Crave Club cloud kitchen menu',
    ogImageType: 'image/webp',
    ogImageWidth: 640,
    ogImageHeight: 478,
    h1: 'The Crave Club Full Food Menu',
    lead: 'Browse 20 handcrafted dishes organized across 10 culinary chapters—from double-seared smash burgers and sourdough club melts to 48-hour cold-fermented stone-baked pizzas, bronze-die pastas, chilled cold brews, and house-made Italian desserts.',
    sections: [
      {
        heading: 'Burgers, Sandwiches, Loaded Fries & Garlic Bread',
        paragraphs: [
          'Chapter 01 (Burgers) features the Double Smash Classic (₹349) pressed crisp on a seasoned flat-top with aged cheddar and club sauce, alongside the Spicy Hot Honey Chicken Burger (₹369). Chapter 02 (Sandwiches) showcases the Crispy Chicken Club Melt (₹299) on toasted sourdough and the vegetarian Pesto Mozzarella Panini (₹289) on ciabatta.',
          'Chapter 03 (Loaded Fries) serves double-fried Cheddar Bomb Loaded Fries (₹229) and Peri-Peri Smash Fries (₹249) packed in chimney-vented kraft boxes. Chapter 04 (Garlic Bread) offers Roasted Garlic Cheese Loaf (₹189) and Truffle Herb Garlic Pull-Apart Bread (₹219).',
        ],
      },
      {
        heading: 'Stone-Baked Pizzas, Pastas, Lasagna & Desserts',
        paragraphs: [
          'Our 48-hour cold-fermented deck-oven pizzas include the Firehouse Pepperoni Pie (₹499) and the Burrata Margherita Pie (₹459). Pasta and baked mains feature Truffle Garlic Penne Alfredo (₹379), Spicy Vodka Rigatoni (₹399), Seven-Layer Baked Lasagna (₹429), and Spinach & Ricotta Bake (₹389).',
          'Finish your meal with House Cold Brew (₹149), Sparkling Blood Orange Fizz (₹139), Espresso Mascarpone Tiramisu (₹249), or Sea-Salt Fudge Brownie (₹169). Use the menu filters to sort by Vegetarian, Spicy, or Chef’s Pick.',
        ],
      },
    ],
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
    related: [
      { href: '/offers-and-combos', label: 'Discover Our Latest Offers' },
      { href: '/blog', label: 'Read Our Food Stories' },
      { href: '/contact-us', label: 'Get in Touch With Us' },
    ],
  },
  {
    key: 'offers',
    routePath: '/offers-and-combos',
    outFiles: ['_seo/offers-and-combos.html', 'offers-and-combos/index.html'],
    title: 'Food Combo Deals & Offers in Mumbai | The Crave Club',
    description:
      'Save on meal combos for solo lunches, date nights, families, and office parties at The Crave Club. Use promo codes CRAVE20 or LUNCH15 and enquire online today.',
    ogImage: '/src/assets/images/offers_combo_hero_1797907623263.jpg',
    ogImageAlt: 'The Crave Club combo meal spread featuring burgers, pizza, loaded fries, pasta, and desserts',
    ogImageType: 'image/jpeg',
    ogImageWidth: 1376,
    ogImageHeight: 768,
    h1: 'Offers & Combos Built to Share.',
    lead: 'Bundle our smash burgers, stone-baked pizzas, loaded fries, craft beverages, and house desserts for solo lunches, date nights, family dinners, or office feasts—with savings up to 25% compared to individual menu prices.',
    sections: [
      {
        heading: 'Featured Meal Bundles & Promo Codes',
        paragraphs: [
          'Choose The Crave Box for Two (₹959, save 20%) featuring two Double Smash Burgers, one Cheddar Bomb Loaded Fries, two cold beverages, and two fudge brownies. Our Italian Comfort Night bundle (₹1,499) brings together a Firehouse Pepperoni Pie, Truffle Garlic Penne Alfredo, Baked Lasagna, four garlic breads, and two tiramisus.',
          'For weekdays, try the Solo Lunch Club Melt Combo or upgrade with promo code LUNCH15 (11:00 AM – 3:00 PM) for a complimentary cold brew upgrade. First-time bundle enquiries qualify for 20% off with code CRAVE20, and orders over ₹1,499 receive a complimentary Salted Fudge Walnut Brownie using code SWEETDUO.',
        ],
      },
      {
        heading: 'Weekend Late-Night Drop & Group Catering',
        paragraphs: [
          'Every Friday through Sunday from 7:00 PM to 11:30 PM, our ₹699 Late-Night Fries & Brownie Drop pairs Peri-Peri Smash Fries with two Biscoff Swirl Blondie Brownies and two Sparkling Blood Orange Fizzes.',
          'Hosting a team lunch or house party in Lower Parel, Worli, Prabhadevi, or Nariman Point? Our Office & Party Spread serves 6 to 8 guests with smash burgers, pizzas, large loaded fries, garlic bread, and assorted desserts. Email craveclub.lowerparel@gmail.com for custom quotes.',
        ],
      },
    ],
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
    related: [
      { href: '/menu', label: 'Explore Our Food Menu' },
      { href: '/about-us', label: 'Learn About Crave Club' },
      { href: '/contact-us', label: 'Get in Touch With Us' },
    ],
  },
  {
    key: 'about',
    routePath: '/about-us',
    outFiles: ['_seo/about-us.html', 'about-us/index.html'],
    title: 'About The Crave Club | Craft Cloud Kitchen in Mumbai',
    description:
      'Meet the chefs behind The Crave Club, our 48-hour cold-fermented pizza dough, 450°F smash burgers, and delivery-first kitchen standards. Read our story today.',
    ogImage: '/src/assets/images/crave-club-hero-feast.webp',
    ogImageAlt: 'The Crave Club craft kitchen spread in Lower Parel, Mumbai',
    ogImageType: 'image/webp',
    ogImageWidth: 960,
    ogImageHeight: 536,
    h1: 'Good Food. Great Mood. Built for the Ride Home.',
    lead: 'Founded in 2023 in Lower Parel, Mumbai, The Crave Club is a delivery-first craft cloud kitchen built around one principle: restaurant-grade comfort food engineered so crisp edges, melted cheese, and bold flavours survive delivery intact.',
    sections: [
      {
        heading: 'Our Culinary Craft & Packaging Engineering',
        paragraphs: [
          'Every recipe starts from scratch inside Bay 22, Kamala Mills Compound. Our pizza dough cold-ferments for 48 hours before hitting the stone deck oven, burger patties are smashed to order on a seasoned 450°F flat-top for caramelized lace edges, and shoestring fries are double-fried just before packing.',
          'We design packaging alongside our recipes—using chimney-vented kraft boxes to release steam, insulated side cups for warm cheddar and chipotle sauces on longer rides, and tamper-sealed thermal sleeves for every delivery across South Mumbai.',
        ],
      },
      {
        heading: 'Meet the Kitchen Leadership',
        paragraphs: [
          'Executive Chef Aarav Mehta oversees the menu, griddle craft, and stone-baked pizza fermentation program. Head Pastry Chef Nadia Kapoor leads our daily tiramisu trays, sea-salt fudge brownies, and 18-hour steeped cold brew bar.',
          'Operations Lead Rohan Deshmukh manages packaging testing, temperature retention, and dispatch logistics to keep estimated arrival times crisp across Lower Parel, Worli Sea Face, Prabhadevi, and Nariman Point.',
        ],
      },
    ],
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
    related: [
      { href: '/menu', label: 'Explore Our Food Menu' },
      { href: '/contact-us', label: 'Get in Touch With Us' },
      { href: '/blog', label: 'Read Our Food Stories' },
    ],
  },
  {
    key: 'contact',
    routePath: '/contact-us',
    outFiles: ['_seo/contact-us.html', 'contact-us/index.html'],
    title: 'Contact The Crave Club | Lower Parel Delivery & Help',
    description:
      'Call our Lower Parel kitchen desk, check Mumbai delivery zones and ETAs, or send catering and order enquiries directly. Reach The Crave Club team right now.',
    ogImage: '/src/assets/images/crave-club-hero-feast.webp',
    ogImageAlt: 'The Crave Club Lower Parel kitchen contact and delivery zones',
    ogImageType: 'image/webp',
    ogImageWidth: 960,
    ogImageHeight: 536,
    h1: 'Contact Our Lower Parel Cloud Kitchen.',
    lead: 'Reach The Crave Club kitchen desk for order enquiries, combo box customisation, office catering quotes, dietary questions, or express curbside pickup from Bay 22, Kamala Mills Compound, Senapati Bapat Marg, Lower Parel, Mumbai 400013.',
    sections: [
      {
        heading: 'Direct Email Desk & Service Hours',
        paragraphs: [
          'Email our kitchen team directly at craveclub.lowerparel@gmail.com. During service hours, our dispatch desk replies within 15 minutes with availability, preparation timing, and delivery confirmation.',
          'Kitchen Hours: Monday through Thursday from 11:00 AM to 11:30 PM, and Friday through Sunday from 11:00 AM to 1:00 AM. Express 10-minute curbside takeaway pickup is available at Gate 2, Bay 22, Kamala Mills Compound.',
        ],
      },
      {
        heading: 'Mumbai Delivery Zones & Estimated Arrival Times',
        paragraphs: [
          'We deliver within an 8 km radius of Lower Parel: Lower Parel (estimated 14 mins, free delivery over ₹499), Worli Sea Face (estimated 18 mins, free delivery over ₹499), Prabhadevi (estimated 21 mins, ₹30 flat fee), and Nariman Point (estimated 28 mins, ₹40 flat fee).',
          'For group catering over 10 guests, mention your preferred delivery slot and spice preferences inside your enquiry message so we can pack sauces separately on request.',
        ],
      },
    ],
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
    related: [
      { href: '/menu', label: 'Explore Our Food Menu' },
      { href: '/offers-and-combos', label: 'Discover Our Latest Offers' },
      { href: '/about-us', label: 'Learn About Crave Club' },
    ],
  },
  {
    key: 'blog',
    routePath: '/blog',
    outFiles: ['_seo/blog.html', 'blog/index.html'],
    title: 'Food Blog & Kitchen Stories | The Crave Club Journal',
    description:
      'Read The Crave Club blog for smash burger craft, crispy fries packaging notes, pizza fermentation tips, and pairing guides straight from our chefs. Dive in now.',
    ogImage: '/src/assets/images/double-smash-burger.webp',
    ogImageAlt: 'Double smash burger with caramelized lace edges from The Crave Club journal',
    ogImageType: 'image/webp',
    ogImageWidth: 640,
    ogImageHeight: 478,
    h1: 'The Crave Club Kitchen Journal & Food Stories',
    lead: 'Go behind the flat-top and stone deck oven with our chefs. Read practical notes on lace-crisp smash burgers, steam-vented loaded fries packaging, 48-hour cold-fermented pizza dough, reheating guides, and cold brew dessert pairings.',
    sections: [
      {
        heading: 'Featured Kitchen Dispatches',
        paragraphs: [
          'Why Lace-Crisp Edges Make a Better Smash Burger (by Chef Aarav Mehta): How an 80/20 chuck-and-short-rib blend pressed thin onto seasoned carbon steel creates maximum Maillard crust without sacrificing juiciness.',
          'How We Keep Loaded Fries Crispy on Every Ride (by Rohan Deshmukh): Double-frying timing, perforated cooling racks, staggered chimney-vented kraft boxes, and insulated side cups for warm cheddar sauce on trips over 15 minutes.',
        ],
      },
      {
        heading: 'Desserts, Fermentation & Home Reheating Tips',
        paragraphs: [
          'Pairing Cold Brew Beverages With House Tiramisu (by Nadia Kapoor): How 18-hour dark-roast cold brew balances whipped mascarpone cream and espresso-dipped savoiardi biscuits for a bright late-night finish.',
          'To reheat leftovers at home, air-fry loaded fries or garlic bread at 375°F for 3 minutes, and warm stone-baked pizza slices in a covered cast-iron skillet over medium-low heat for 4 minutes.',
        ],
      },
    ],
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
    related: [
      { href: '/menu', label: 'Explore Our Food Menu' },
      { href: '/offers-and-combos', label: 'Discover Our Latest Offers' },
      { href: '/about-us', label: 'Learn About Crave Club' },
    ],
  },
];

const ROUTE_BY_PATH = new Map(STATIC_SEO_ROUTES.map((r) => [r.routePath, r]));

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildJsonLd(route: StaticSeoRoute, origin: string): string {
  const canonical = `${origin}${route.routePath}`;
  const restaurantId = `${origin}/#restaurant`;
  const websiteId = `${origin}/#website`;
  const faqNode = {
    '@type': 'FAQPage',
    '@id': `${canonical}#faq`,
    mainEntity: route.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const baseRestaurant = {
    '@type': 'Restaurant',
    '@id': restaurantId,
    name: BUSINESS.name,
    alternateName: BUSINESS.alternateName,
    url: `${origin}/`,
    image: `${origin}${route.ogImage}`,
    email: BUSINESS.email,
    priceRange: BUSINESS.priceRange,
    foundingDate: BUSINESS.foundingDate,
    hasMenu: `${origin}/menu`,
    servesCuisine: ['American', 'Italian', 'Burgers', 'Pizza', 'Pasta', 'Desserts'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.addressLocality,
      addressRegion: BUSINESS.addressRegion,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS.latitude,
      longitude: BUSINESS.longitude,
    },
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

  const pageTypeMap: Record<StaticSeoRoute['key'], string> = {
    home: 'WebPage',
    menu: 'WebPage',
    offers: 'WebPage',
    about: 'AboutPage',
    contact: 'ContactPage',
    blog: 'CollectionPage',
  };

  const graph: Array<Record<string, unknown>> = [
    baseRestaurant,
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: BUSINESS.name,
      url: `${origin}/`,
      publisher: { '@id': restaurantId },
    },
  ];

  if (route.key !== 'home') {
    graph.push({
      '@type': pageTypeMap[route.key],
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: route.title,
      description: route.description,
      isPartOf: { '@id': websiteId },
      about: { '@id': restaurantId },
    });
  }

  graph.push(faqNode);

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

function buildStaticBodyFallback(route: StaticSeoRoute): string {
  const navHtml = NAV_LINKS.map(
    (link) => `<a href="${link.href}">${escapeHtml(link.label)}</a>`
  ).join(' · ');

  const sectionsHtml = route.sections
    .map(
      (sec) => `      <section>
        <h2>${escapeHtml(sec.heading)}</h2>
${sec.paragraphs.map((p) => `        <p>${escapeHtml(p)}</p>`).join('\n')}
      </section>`
    )
    .join('\n');

  const faqsHtml = route.faqs
    .map(
      (faq) => `        <article>
          <h3>${escapeHtml(faq.question)}</h3>
          <p>${escapeHtml(faq.answer)}</p>
        </article>`
    )
    .join('\n');

  const relatedHtml = route.related
    .map((item) => `<li><a href="${item.href}">${escapeHtml(item.label)}</a></li>`)
    .join('');

  return `<div id="root">
      <header>
        <a href="/">The Crave Club</a>
        <nav aria-label="Main navigation">${navHtml}</nav>
      </header>
      <main>
        <h1>${escapeHtml(route.h1)}</h1>
        <p>${escapeHtml(route.lead)}</p>
${sectionsHtml}
        <section>
          <h2>Frequently Asked Questions</h2>
${faqsHtml}
        </section>
        <nav aria-label="Explore related pages">
          <ul>${relatedHtml}</ul>
        </nav>
      </main>
      <footer>
        <p>The Crave Club — ${escapeHtml(BUSINESS.streetAddress)}, ${BUSINESS.addressLocality} ${BUSINESS.postalCode}</p>
        <p>Email: <a href="mailto:${BUSINESS.email}">${BUSINESS.email}</a></p>
        <nav aria-label="Footer navigation">${navHtml}</nav>
      </footer>
    </div>`;
}

function upsertMetaTag(html: string, pattern: RegExp, replacement: string): string {
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }
  return html.replace('</head>', `    ${replacement}\n  </head>`);
}

export function applySeoToHtml(
  baseHtml: string,
  routePath: string,
  siteOrigin: string
): string {
  const normalized = routePath.toLowerCase().replace(/\/+$/, '') || '/';
  const route = ROUTE_BY_PATH.get(normalized);
  if (!route) return baseHtml;

  const origin = siteOrigin || DEFAULT_ORIGIN;
  const canonical = `${origin}${route.routePath}`;
  const ogImageAbs = `${origin}${route.ogImage}`;
  const jsonLd = buildJsonLd(route, origin);

  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`);
  html = upsertMetaTag(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeHtml(route.description)}" />`);
  html = upsertMetaTag(html, /<meta property="og:type" content="[^"]*"\s*\/?>/, `<meta property="og:type" content="website" />`);
  html = upsertMetaTag(html, /<meta property="og:locale" content="[^"]*"\s*\/?>/, `<meta property="og:locale" content="en_IN" />`);
  html = upsertMetaTag(html, /<meta property="og:site_name" content="[^"]*"\s*\/?>/, `<meta property="og:site_name" content="The Crave Club" />`);
  html = upsertMetaTag(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeHtml(route.title)}" />`);
  html = upsertMetaTag(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeHtml(route.description)}" />`);
  html = upsertMetaTag(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`);
  html = upsertMetaTag(html, /<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${ogImageAbs}" />`);
  html = upsertMetaTag(html, /<meta property="og:image:type" content="[^"]*"\s*\/?>/, `<meta property="og:image:type" content="${route.ogImageType}" />`);
  html = upsertMetaTag(html, /<meta property="og:image:width" content="[^"]*"\s*\/?>/, `<meta property="og:image:width" content="${route.ogImageWidth}" />`);
  html = upsertMetaTag(html, /<meta property="og:image:height" content="[^"]*"\s*\/?>/, `<meta property="og:image:height" content="${route.ogImageHeight}" />`);
  html = upsertMetaTag(html, /<meta property="og:image:alt" content="[^"]*"\s*\/?>/, `<meta property="og:image:alt" content="${escapeHtml(route.ogImageAlt)}" />`);
  html = upsertMetaTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`);
  html = upsertMetaTag(html, /<meta name="twitter:card" content="[^"]*"\s*\/?>/, `<meta name="twitter:card" content="summary_large_image" />`);
  html = upsertMetaTag(html, /<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`);
  html = upsertMetaTag(html, /<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`);
  html = upsertMetaTag(html, /<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${ogImageAbs}" />`);
  html = html.replace(
    /<script id="crave-club-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="crave-club-jsonld" type="application/ld+json">${jsonLd}</script>`
  );
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>(?=\s*<script|\s*<\/body>)/,
    buildStaticBodyFallback(route)
  );

  return html;
}

export function generatePrerenderedSeoFiles(distDir: string, siteOrigin: string): void {
  const baseIndexPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(baseIndexPath)) return;

  const baseHtml = fs.readFileSync(baseIndexPath, 'utf-8');
  for (const route of STATIC_SEO_ROUTES) {
    const html = applySeoToHtml(baseHtml, route.routePath, siteOrigin);
    for (const relOut of route.outFiles) {
      const targetPath = path.join(distDir, relOut);
      fs.mkdirSync(path.dirname(targetPath), { recursive: true });
      fs.writeFileSync(targetPath, html, 'utf-8');
    }
  }
}
