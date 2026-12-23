export type MenuCategory =
  | 'All'
  | 'Burgers'
  | 'Sandwiches'
  | 'Loaded Fries'
  | 'Garlic Bread'
  | 'Pizza'
  | 'Pasta'
  | 'Lasagna'
  | 'Beverages'
  | 'Tiramisu'
  | 'Brownies';

export type DishIllustrationKey =
  | 'sandwich'
  | 'garlic-bread'
  | 'lasagna'
  | 'beverage'
  | 'brownie';

export interface MenuDish {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  categoryLabel: string;
  price: number;
  description: string;
  note: string;
  noteTone?: 'gold' | 'red' | 'muted';
  image?: string;
  fallbackImage?: string;
  imageAlt?: string;
  illustration?: DishIllustrationKey;
  featuredOnDefault?: boolean;
}

export interface ComboOffer {
  id: string;
  name: string;
  enquiryName: string;
  label: string;
  labelTone: 'red' | 'gold';
  price: number;
  description: string;
  includes: string[];
}

export interface BlogArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  published: string;
  paragraphs: string[];
  kitchenTip: string;
  pairedDishId: string;
}

export const BRAND_LOGO_URL =
  '/assets/aistudio/Crave_Club_Culinary_Logo_3ff8bc61.png';

export const HERO_IMAGE = '/src/assets/images/crave-club-hero-feast.webp';

export const HERO_FALLBACK_IMAGE = '/src/assets/images/crave-club-hero-feast.webp';

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Burgers',
  'Sandwiches',
  'Loaded Fries',
  'Garlic Bread',
  'Pizza',
  'Pasta',
  'Lasagna',
  'Beverages',
  'Tiramisu',
  'Brownies',
];

export const MENU_DISHES: MenuDish[] = [
  {
    id: 'double-smash-classic',
    name: 'Double Smash Classic',
    category: 'Burgers',
    categoryLabel: 'Burgers',
    price: 349,
    description:
      'Two seared beef patties, aged cheddar, crisp pickles, and smoky club sauce on toasted brioche.',
    note: 'Bestseller',
    noteTone: 'gold',
    image: '/src/assets/images/double-smash-burger.webp',
    fallbackImage: '/src/assets/images/double-smash-burger.webp',
    imageAlt: 'Double Smash Classic burger with melted cheddar',
    featuredOnDefault: true,
  },
  {
    id: 'firehouse-pepperoni-pie',
    name: 'Firehouse Pepperoni Pie',
    category: 'Pizza',
    categoryLabel: 'Pizza',
    price: 499,
    description:
      '48-hour fermented dough, crushed San Marzano tomatoes, crispy cup pepperoni, and hot honey drizzle.',
    note: 'Spicy',
    noteTone: 'red',
    image: '/src/assets/images/freshly-baked-pepperoni-pizza.webp',
    fallbackImage: '/src/assets/images/freshly-baked-pepperoni-pizza.webp',
    imageAlt: 'Stone-baked pepperoni pizza with basil',
    featuredOnDefault: true,
  },
  {
    id: 'cheddar-bomb-loaded-fries',
    name: 'Cheddar Bomb Loaded Fries',
    category: 'Loaded Fries',
    categoryLabel: 'Loaded Fries',
    price: 229,
    description:
      'Double-fried skin-on shoestring fries smothered in warm aged cheddar sauce, scallions, and chipotle mayo.',
    note: 'Crowd Pick',
    noteTone: 'gold',
    image: '/src/assets/images/loaded-cheddar-fries.webp',
    fallbackImage: '/src/assets/images/loaded-cheddar-fries.webp',
    imageAlt: 'Crispy golden loaded fries with cheese sauce',
    featuredOnDefault: true,
  },
  {
    id: 'truffle-garlic-penne-alfredo',
    name: 'Truffle Garlic Penne Alfredo',
    category: 'Pasta',
    categoryLabel: 'Pasta',
    price: 379,
    description:
      'Al dente bronze-die penne tossed in roasted garlic cream, aged parmigiano, and cracked black pepper.',
    note: 'Vegetarian',
    noteTone: 'muted',
    image: '/src/assets/images/creamy-garlic-penne-alfredo.webp',
    fallbackImage: '/src/assets/images/creamy-garlic-penne-alfredo.webp',
    imageAlt: 'Creamy penne alfredo pasta with parmesan',
    featuredOnDefault: true,
  },
  {
    id: 'espresso-mascarpone-tiramisu',
    name: 'Espresso Mascarpone Tiramisu',
    category: 'Tiramisu',
    categoryLabel: 'Tiramisu & Brownies',
    price: 249,
    description:
      'Espresso-soaked savoiardi layered with whipped mascarpone cream and Dutch-process cocoa.',
    note: "Chef's Pick",
    noteTone: 'gold',
    image: '/src/assets/images/espresso-mascarpone-tiramisu.webp',
    fallbackImage: '/src/assets/images/espresso-mascarpone-tiramisu.webp',
    imageAlt: 'Layered tiramisu dusted with cocoa beside chocolate brownie',
    featuredOnDefault: true,
  },
  {
    id: 'crispy-chicken-club-melt',
    name: 'Crispy Chicken Club Melt',
    category: 'Sandwiches',
    categoryLabel: 'Sandwiches & Garlic Bread',
    price: 299,
    description:
      'Buttermilk-fried chicken breast, smoked turkey bacon, provolone, and herb aioli on toasted sourdough.',
    note: 'Pairs with Garlic Bread',
    noteTone: 'muted',
    image: '/src/assets/images/crispy_chicken_club_melt_1798010647157.jpg',
    fallbackImage: '/src/assets/images/crispy_chicken_club_melt_1798010647157.jpg',
    imageAlt: 'Crispy Chicken Club Melt sandwich on toasted sourdough',
    illustration: 'sandwich',
    featuredOnDefault: true,
  },
  {
    id: 'roasted-garlic-cheese-bread',
    name: 'Roasted Garlic Pull-Apart Bread',
    category: 'Garlic Bread',
    categoryLabel: 'Garlic Bread',
    price: 189,
    description:
      'Warm hearth-baked loaf brushed with confit garlic herb butter, charred mozzarella, and flaky sea salt.',
    note: 'Vegetarian',
    noteTone: 'muted',
    image: '/src/assets/images/roasted_garlic_bread_1798010649071.jpg',
    imageAlt: 'Warm roasted garlic pull-apart cheese bread in cast iron skillet',
    illustration: 'garlic-bread',
  },
  {
    id: 'seven-layer-baked-lasagna',
    name: 'Seven-Layer Baked Lasagna',
    category: 'Lasagna',
    categoryLabel: 'Lasagna',
    price: 429,
    description:
      'Fresh pasta sheets layered with slow-simmered ragu, whipped ricotta, nutmeg bechamel, and blistered mozzarella.',
    note: 'House Specialty',
    noteTone: 'gold',
    image: '/src/assets/images/seven_layer_lasagna_1798010649709.jpg',
    imageAlt: 'Seven-layer baked lasagna with blistered mozzarella and fresh basil',
    illustration: 'lasagna',
  },
  {
    id: 'cold-brew-vanilla-cream',
    name: 'House Cold Brew & Citrus Soda',
    category: 'Beverages',
    categoryLabel: 'Beverages',
    price: 149,
    description:
      '18-hour steeped dark-roast cold brew served over clear ice with optional sweet cream or blood orange spritz.',
    note: 'Chilled to Order',
    noteTone: 'muted',
    image: '/src/assets/images/craft_cold_brew_drinks_1798010650243.jpg',
    imageAlt: 'Iced cold brew coffee and sparkling blood orange citrus fizz',
    illustration: 'beverage',
  },
  {
    id: 'sea-salt-fudge-brownie',
    name: 'Sea-Salt Fudge Brownie',
    category: 'Brownies',
    categoryLabel: 'Brownies',
    price: 169,
    description:
      'Dense 70% dark chocolate center with crackled meringue-like top, finished with flaky Maldon sea salt.',
    note: 'Freshly Baked',
    noteTone: 'gold',
    image: '/src/assets/images/sea_salt_fudge_brownie_1798010651072.jpg',
    imageAlt: 'Dark chocolate sea-salt fudge brownies on ceramic plate',
    illustration: 'brownie',
  },
];

export const COMBO_OFFERS: ComboOffer[] = [
  {
    id: 'crave-box-for-two',
    name: 'The Crave Box for Two',
    enquiryName: 'The Crave Box for Two',
    label: 'Save 20%',
    labelTone: 'red',
    price: 959,
    description:
      '2 Double Smash Burgers, 1 Cheddar Bomb Loaded Fries, 2 Cold Beverages, and 2 Fudgy Brownies.',
    includes: ['2 Double Smash Burgers', '1 Loaded Fries', '2 Cold Beverages', '2 Fudge Brownies'],
  },
  {
    id: 'italian-comfort-night',
    name: 'Italian Comfort Night',
    enquiryName: 'Italian Comfort Night Combo',
    label: 'Weekend Feast',
    labelTone: 'gold',
    price: 1499,
    description:
      '1 Firehouse Pepperoni Pie, 1 Truffle Garlic Penne Alfredo, 1 Baked Lasagna, 4 Cheesy Garlic Breads, and 2 Tiramisus.',
    includes: [
      '1 Pepperoni Pie',
      '1 Penne Alfredo',
      '1 Baked Lasagna',
      '4 Garlic Breads',
      '2 Tiramisus',
    ],
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'smash-burger-lace-edges',
    category: 'Kitchen Craft',
    readTime: '4 min read',
    title: 'Why Lace-Crisp Edges Make a Better Smash Burger',
    excerpt:
      'The griddle temperature and beef-to-fat ratio behind our signature double smash.',
    author: 'Chef Aarav Mehta, Culinary Director',
    published: 'December 2026',
    paragraphs: [
      'A classic steakhouse burger relies on thickness and a soft pink center. A proper smash burger plays an entirely different game: maximum surface contact on seasoned carbon steel so the Maillard reaction turns every millimeter of beef into deeply savory crust.',
      'We grind an 80/20 chuck-and-short-rib blend chilled just above freezing, portioned into loose 3-ounce balls. Pressing firmly onto a dry 475°F flat-top forces the edges paper-thin, creating delicate caramelized lace that stays audibly crisp inside a toasted brioche bun.',
      'Timing the cheese matters just as much. Sharp aged cheddar lands the second the patties flip, melting into the crevices rather than pooling out of the wrapper. Add cold crinkle pickles and smoky club sauce right before sealing, and the contrast stays sharp from the first bite to the last.',
    ],
    kitchenTip:
      'Skip resting smash patties — they travel best tucked straight into buttered brioche with pickles shielding the bottom bun.',
    pairedDishId: 'double-smash-classic',
  },
  {
    id: 'loaded-fries-stay-crispy',
    category: 'Packaging',
    readTime: '3 min read',
    title: 'How We Keep Loaded Fries Crispy on Every Ride',
    excerpt:
      'Steam vents, double-fry timing, and why cheese sauce rides in its own insulated cup when needed.',
    author: 'Rohan Deshmukh, Dispatch & Concierge',
    published: 'November 2026',
    paragraphs: [
      'Nothing ruins a delivery dinner faster than trapped steam turning golden fries limp. When we designed The Crave Club menu exclusively for travel, shoestring fries were the first problem we refused to compromise on.',
      'Every batch goes through a two-stage fry: a gentle blanch to set the starch, a full chill on perforated racks, and a fast final plunge at 375°F seconds before packing. That glassy exterior buys precious minutes against humidity.',
      'Our custom kraft boxes feature staggered chimney vents along the upper fold so hot vapor escapes upward without letting cold air drop straight in. For trips over 15 minutes, we automatically pack warm cheddar sauce and chipotle mayo alongside the fries so you pour right at the table.',
    ],
    kitchenTip:
      'Order for a group across town? Add a note in your enquiry and we will pack sauces separately at no extra charge.',
    pairedDishId: 'cheddar-bomb-loaded-fries',
  },
  {
    id: 'cold-brew-tiramisu-pairing',
    category: 'Desserts',
    readTime: '5 min read',
    title: 'Pairing Cold Brew Beverages With House Tiramisu',
    excerpt:
      'How dark-roast espresso balances mascarpone richness for the ultimate late-night sweet finish.',
    author: 'Nadia Kapoor, Pastry & Cold Brew',
    published: 'October 2026',
    paragraphs: [
      'Sweet desserts often feel heavy after burgers or stone-baked pizza. The secret to a bright finish is matching richness with gentle bitterness and cool acidity — which is why coffee and mascarpone have belonged together for generations.',
      'Our tiramisu starts with savoiardi dipped briskly in cooled double-shot espresso so the biscuits stay structured instead of soggy. Between each layer sits whipped mascarpone folded with just enough sugar to highlight its fresh cream aroma.',
      'Alongside it, an 18-hour cold brew cuts through the cocoa dusting with smooth chocolatey undertones and zero harsh heat. If you are sharing a Crave Box, split a slice and a chilled cup right after the savory plates clear.',
    ],
    kitchenTip:
      'Keep tiramisu chilled until 10 minutes before serving for clean layers and the softest spoonful.',
    pairedDishId: 'espresso-mascarpone-tiramisu',
  },
];

export const INITIAL_ENQUIRY_ITEMS = [
  { id: 'double-smash-classic', name: 'Double Smash Classic', price: 349, quantity: 1 },
  { id: 'cheddar-bomb-loaded-fries', name: 'Cheddar Bomb Loaded Fries', price: 229, quantity: 1 },
];

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatCurrency(amount: number): string {
  return inrFormatter.format(amount);
}
