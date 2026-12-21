export type PageRoute = 'home' | 'menu' | 'offers' | 'about' | 'blog' | 'contact';

export type MenuChapterCategory =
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

export type MenuDishTag = 'All' | 'Vegetarian' | 'Spicy' | "Chef's Pick";

export interface EditorialMenuDish {
  id: string;
  name: string;
  category: MenuChapterCategory;
  tag: Exclude<MenuDishTag, 'All'>;
  tagBadge?: string; // Override label shown on card (e.g. "Chilled 400ml")
  price: number;
  description: string;
}

export interface EditorialChapter {
  number: string;
  category: MenuChapterCategory;
  label: string;
  title: string;
  quote?: string;
  image: string;
  imageAlt: string;
  captionBadge?: string;
  captionQuote?: string;
  dishes: EditorialMenuDish[];
}

export interface OffersComboItem {
  id: string;
  name: string;
  occasion: 'Solo' | 'For Two' | 'Family' | 'Party';
  occasionLabel: string;
  badge?: string;
  badgeTone?: 'red' | 'gold';
  price: number;
  description: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
}

export interface PromoCodeItem {
  kicker: string;
  title: string;
  subtitle: string;
  code: string;
}

export const MENU_PAGE_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCHetAqq-sYDkW5qvfK7y2OP64ks9dvzgkXkzLSfY9usqBsmRp95sQ6p8hQKtkT9h9AwmFmdCMnDe7KFmL6kUk72uHilI3C0ojbEd5MQVARuxjd9E57PQCwoJt_HvTzn2-tTpVQ1gWDSDvBpVrdES87d_37KeDnKkshCKaEy8_-HE1mdtsHTEzIGDwrtyu2RuguOxMY9ELeZyihCxcQjG-3XQJaoq6mkzYhzk0lvz6TNqY58kM98tzE5Og';

export const MENU_PAGE_HERO_IMAGE = '/src/assets/images/crave-club-hero-feast.webp';

export const MENU_CHAPTER_FILTER_LIST: Array<{
  category: 'All' | MenuChapterCategory;
  label: string;
}> = [
  { category: 'All', label: 'All 10 Chapters' },
  { category: 'Burgers', label: '01 Burgers' },
  { category: 'Sandwiches', label: '02 Sandwiches' },
  { category: 'Loaded Fries', label: '03 Loaded Fries' },
  { category: 'Garlic Bread', label: '04 Garlic Bread' },
  { category: 'Pizza', label: '05 Pizza' },
  { category: 'Pasta', label: '06 Pasta' },
  { category: 'Lasagna', label: '07 Lasagna' },
  { category: 'Beverages', label: '08 Beverages' },
  { category: 'Tiramisu', label: '09 Tiramisu' },
  { category: 'Brownies', label: '10 Brownies' },
];

export const MENU_TAG_FILTERS: Array<{ tag: MenuDishTag; label: string }> = [
  { tag: 'All', label: 'All Dishes' },
  { tag: 'Vegetarian', label: 'Vegetarian' },
  { tag: 'Spicy', label: 'Spicy' },
  { tag: "Chef's Pick", label: "Chef's Pick" },
];

export const MENU_CHAPTERS: EditorialChapter[] = [
  {
    number: '01',
    category: 'Burgers',
    label: 'Chapter 01 / Burgers',
    title: 'The Griddle & Brioche',
    image: '/src/assets/images/double-smash-burger.webp',
    imageAlt: 'Double Smash Classic burger',
    captionBadge: 'Cover Feature • 01',
    captionQuote: 'Seared on cast iron at 450°F for lace-crisp edges.',
    dishes: [
      {
        id: 'double-smash-classic',
        name: 'Double Smash Classic',
        category: 'Burgers',
        tag: "Chef's Pick",
        price: 349,
        description:
          'Two seared beef patties, aged cheddar, house pickles, and smoky club sauce on toasted brioche.',
      },
      {
        id: 'nashville-hot-crunch-burger',
        name: 'Nashville Hot Crunch Burger',
        category: 'Burgers',
        tag: 'Spicy',
        price: 369,
        description:
          'Crispy spiced chicken thigh, chili oil glaze, tangy slaw, and dill pickles on buttered brioche.',
      },
    ],
  },
  {
    number: '02',
    category: 'Sandwiches',
    label: 'Chapter 02 / Sandwiches',
    title: 'Sourdough & Ciabatta',
    quote: '“Layered for structural crunch—golden sourdough toasted in herb butter.”',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA8MBzSd9c4Tlz1d-H60kDNgpcRnx2e8VUgwyofVKqmBVYXMb8kkgjSTYMVewcC2zd2EA8AtCSRONwpIQoW-zxTGLSLxDI3SY4g5Y7KCq69S9nUFVHIcmXyueeDMMqDqAOwOkSi4U-QR_JmPzpGwoYUXWaTAO8XULf5KTR2wfmVqV24p0uwTw21ufl2s_KsxKhHW6dDZJ2uS9gYuW81LckWtBICxdSLI7sniKfJ81ldA7uxUf8Kjg',
    imageAlt: 'Crispy Chicken Club Melt sandwich',
    dishes: [
      {
        id: 'crispy-chicken-club-melt',
        name: 'Crispy Chicken Club Melt',
        category: 'Sandwiches',
        tag: "Chef's Pick",
        price: 299,
        description:
          'Buttermilk-fried chicken breast, smoked turkey bacon, provolone, and herb aioli on toasted sourdough.',
      },
      {
        id: 'pesto-mozzarella-panini',
        name: 'Pesto Mozzarella Panini',
        category: 'Sandwiches',
        tag: 'Vegetarian',
        price: 289,
        description:
          'Fresh basil pesto, melted mozzarella, roasted heirloom tomatoes, and balsamic glaze on ciabatta.',
      },
    ],
  },
  {
    number: '03',
    category: 'Loaded Fries',
    label: 'Chapter 03',
    title: 'Loaded Fries',
    image: '/src/assets/images/loaded-cheddar-fries.webp',
    imageAlt: 'Loaded Fries',
    dishes: [
      {
        id: 'cheddar-bomb-loaded-fries',
        name: 'Cheddar Bomb Loaded Fries',
        category: 'Loaded Fries',
        tag: 'Vegetarian',
        price: 229,
        description:
          'Double-fried skin-on shoestring fries smothered in warm aged cheddar sauce, scallions, and chipotle mayo.',
      },
      {
        id: 'peri-peri-smash-fries',
        name: 'Peri-Peri Smash Fries',
        category: 'Loaded Fries',
        tag: 'Spicy',
        price: 249,
        description:
          'Crinkle fries dusted with house peri-peri spice, pickled jalapenos, garlic crema, and crispy shallots.',
      },
    ],
  },
  {
    number: '04',
    category: 'Garlic Bread',
    label: 'Chapter 04',
    title: 'Garlic Bread',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCPmQeBLhph37xJXguuHPZjFYSHcem8U___jf4uYjey-0MS_QZ-UJodxgUxDHSVmqndRokOOJ81zpXJwexpcPvb8vmbcgn8Kj0Augi4PASELOGLJ2dXjN6JFK9JPNnfbRhvhm0YSIIymNrKCApasvBp_Ua9-I1oHmXEBrILSj470MRUIwPImwmjGNnbE_eGHkqdywAnPj6diz4ozhdnUV8FgUhvE4BpKDbP3bmXUSJQrrnINFNrnZPnvLlr',
    imageAlt: 'Artisan Garlic Bread',
    dishes: [
      {
        id: 'roasted-garlic-cheese-loaf',
        name: 'Roasted Garlic Cheese Loaf',
        category: 'Garlic Bread',
        tag: 'Vegetarian',
        price: 179,
        description:
          'Four thick artisan slices brushed with whipped confit garlic butter, mozzarella, and fresh parsley.',
      },
      {
        id: 'chili-herb-pull-apart-bread',
        name: 'Chili Herb Pull-Apart Bread',
        category: 'Garlic Bread',
        tag: 'Spicy',
        price: 199,
        description:
          'Warm sourdough knots glazed with roasted garlic, Calabrian chili flakes, and aged parmesan.',
      },
    ],
  },
  {
    number: '05',
    category: 'Pizza',
    label: 'Chapter 05 / Stone-Baked',
    title: '48-Hour Fermented Pies',
    quote: 'Blistered deck-oven crusts, San Marzano tomatoes, and cold-pressed oil.',
    image: '/src/assets/images/freshly-baked-pepperoni-pizza.webp',
    imageAlt: 'Stone-Baked Pizza',
    dishes: [
      {
        id: 'firehouse-pepperoni-pie',
        name: 'Firehouse Pepperoni Pie',
        category: 'Pizza',
        tag: 'Spicy',
        price: 499,
        description:
          '48-hour fermented dough, crushed San Marzano tomatoes, crispy cup pepperoni, and hot honey drizzle.',
      },
      {
        id: 'burrata-margherita-pie',
        name: 'Burrata Margherita Pie',
        category: 'Pizza',
        tag: 'Vegetarian',
        price: 449,
        description:
          'Stone-baked blistered crust topped with creamy burrata, sweet basil leaves, and cold-pressed olive oil.',
      },
    ],
  },
  {
    number: '06',
    category: 'Pasta',
    label: 'Chapter 06 / Pasta',
    title: 'Bronze-Die Classics',
    image: '/src/assets/images/creamy-garlic-penne-alfredo.webp',
    imageAlt: 'Bronze-die Pasta',
    dishes: [
      {
        id: 'truffle-garlic-penne-alfredo',
        name: 'Truffle Garlic Penne Alfredo',
        category: 'Pasta',
        tag: 'Vegetarian',
        price: 379,
        description:
          'Al dente bronze-die penne tossed in roasted garlic cream, aged parmigiano, and cracked black pepper.',
      },
      {
        id: 'spicy-vodka-rigatoni',
        name: 'Spicy Vodka Rigatoni',
        category: 'Pasta',
        tag: 'Spicy',
        price: 399,
        description:
          'Silky Calabrian chili tomato cream sauce, caramelized shallots, and toasted garlic breadcrumbs.',
      },
    ],
  },
  {
    number: '07',
    category: 'Lasagna',
    label: 'Chapter 07 / Lasagna',
    title: 'Five-Layer Hearth Bakes',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC4gHCNuDp6ot67hFU9hGs0FZaCyZhUWUUklB8VoF45JD2BI-u-f5j6Zxt-i6M4exy2yKOwg_1dhctHGPFvVDbd31vK_pi7l-iIk9VwcmQZgXIhPoRtktlQj_6vGu15bNJwa9PXYzcrZMCRFFN1uwiJJbwSpI7FRDnRZNMAy96JIplDvk0uerX3SF6wTWTT3fRi3-P3T46Bh20s7lqFAegxHQRhiarY6prVGbuvh6CxiiTefKg6',
    imageAlt: 'Slow-Simmered Lasagna',
    dishes: [
      {
        id: 'slow-simmered-beef-lasagna',
        name: 'Slow-Simmered Beef Lasagna',
        category: 'Lasagna',
        tag: "Chef's Pick",
        price: 429,
        description:
          'Five layers of fresh pasta sheets, six-hour ragu, creamy bechamel, and blistered mozzarella crust.',
      },
      {
        id: 'spinach-ricotta-bake',
        name: 'Spinach & Ricotta Bake',
        category: 'Lasagna',
        tag: 'Vegetarian',
        price: 389,
        description:
          'Whipped lemon-nutmeg ricotta, roasted baby spinach, herb marinara, and golden parmesan top.',
      },
    ],
  },
  {
    number: '08',
    category: 'Beverages',
    label: 'Chapter 08 / Cellar & Pour',
    title: 'Craft Beverages',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBkK9jBOU55Q-h3o-bzb323ORlVAEYk8qZ-sIXK4ki56jXrT5qs0ErfdnnuJZj4GPPCwVYgo-XENIUVEla9ZGf3ijw9axf5o074XXqDv7KDpavcRgJODmsSHFqlNk4uf_hakc7qWkNpEo1g3lYtDEdo3yWl8VQ1Bw3XLZM-YJe9C9aQs3OePxvFzFo8M2W5vTKKYjwjZa6AMBM7HbOHkBjza2rHKkiC-MBoUMN3n6d3Z8791SI9cqXi',
    imageAlt: 'Craft Beverages',
    dishes: [
      {
        id: 'vanilla-bean-cold-brew',
        name: 'Vanilla Bean Cold Brew',
        category: 'Beverages',
        tag: 'Vegetarian',
        tagBadge: 'Chilled 400ml',
        price: 149,
        description:
          '18-hour steeped single-origin cold brew finished with Madagascar vanilla sweet cream.',
      },
      {
        id: 'sparkling-blood-orange-fizz',
        name: 'Sparkling Blood Orange Fizz',
        category: 'Beverages',
        tag: 'Vegetarian',
        price: 139,
        description:
          'Pressed Sicilian blood orange juice, rosemary syrup, and crisp sparkling mineral water.',
      },
    ],
  },
  {
    number: '09',
    category: 'Tiramisu',
    label: 'Chapter 09',
    title: 'Tiramisu',
    image: '/src/assets/images/espresso-mascarpone-tiramisu.webp',
    imageAlt: 'House Tiramisu',
    dishes: [
      {
        id: 'espresso-mascarpone-tiramisu',
        name: 'Espresso Mascarpone Tiramisu',
        category: 'Tiramisu',
        tag: "Chef's Pick",
        price: 249,
        description:
          'Espresso-soaked savoiardi layered with whipped mascarpone cream and Dutch-process cocoa.',
      },
      {
        id: 'hazelnut-mocha-tiramisu',
        name: 'Hazelnut Mocha Tiramisu',
        category: 'Tiramisu',
        tag: 'Vegetarian',
        price: 269,
        description:
          'Piedmont hazelnut praline folded into mascarpone mousse with dark chocolate shavings.',
      },
    ],
  },
  {
    number: '10',
    category: 'Brownies',
    label: 'Chapter 10',
    title: 'Brownies',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAwO4PzkgF31GVsfSIzrOoCh9faXKJGTRSDY3gNuNJVPO42Sk30qwZ4B5io9cnUvDaacCnRi9iWnu3AAVAW2-jo4AlkNzbUOcNwK8WzDDqQTxns5WHOAiMEGPfzQ218xeowvZtx_mpatheeD0l2odSwIrEiDblJ6gZ4e1olm6f9ef2LZc1yK33tZflXHAoWJy0ZSH9DfJPwxtw9TFryqP_Vf81TAuRYgaIWfvaoazr2VAziPPB7',
    imageAlt: 'Fudge Brownies',
    dishes: [
      {
        id: 'salted-fudge-walnut-brownie',
        name: 'Salted Fudge Walnut Brownie',
        category: 'Brownies',
        tag: 'Vegetarian',
        price: 169,
        description:
          '70% dark chocolate ganache center, crinkly top crust, and flaky sea salt finish.',
      },
      {
        id: 'biscoff-swirl-blondie-brownie',
        name: 'Biscoff Swirl Blondie Brownie',
        category: 'Brownies',
        tag: "Chef's Pick",
        price: 189,
        description:
          'Caramelized spiced cookie butter marbled through rich cocoa batter and topped with crisp crumbs.',
      },
    ],
  },
];

export const ALL_EDITORIAL_DISHES: EditorialMenuDish[] = MENU_CHAPTERS.flatMap(
  (ch) => ch.dishes
);

// === OFFERS & COMBOS — BENTO GRID DATA ===
export const OFFERS_PAGE_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCr3vZ8ksMk7W7BUsqRO37fQLEpHCZq6fndBL7nC2dwiye07HLhPa25QASpsXBU5RFBaY6EFoIVq8v2utMiZnZqQ37kOKgktIzKjhD2BM2sYKD_2E5w6amsVCn6Dtw8Ihy_pX82a2oNm0cn5Ols8-y7oUH1vr2ImorEz1h7CCgj5PoJ9-3KdP7rcwGIglgiAP6xzyX1BZKwkrND3wtIGMtKud9ZIr-qSotV0Z1FrNp0-KjeBU6KfAnKE6A';

export const OFFERS_PAGE_HERO_IMAGE = '/src/assets/images/crave-club-hero-feast.webp';

export const PROMO_CODES: PromoCodeItem[] = [
  {
    kicker: 'First Bundle Perk',
    title: '20% Off Any Combo Box',
    subtitle: 'Mention code in email enquiry',
    code: 'CRAVE20',
  },
  {
    kicker: 'Weekday 11 AM – 3 PM',
    title: 'Free Cold Brew Upgrade',
    subtitle: 'With any Solo Lunch bundle',
    code: 'LUNCH15',
  },
  {
    kicker: 'Orders Over ₹1,499',
    title: 'Complimentary Brownie',
    subtitle: 'Salted Fudge Walnut Brownie',
    code: 'SWEETDUO',
  },
];

export const OFFERS_COMBOS: OffersComboItem[] = [
  {
    id: 'crave-box-for-two',
    name: 'The Crave Box for Two',
    occasion: 'For Two',
    occasionLabel: 'For Two',
    badge: 'Save 20% • Most Popular',
    badgeTone: 'red',
    price: 959,
    description:
      '2 Double Smash Burgers, 1 Cheddar Bomb Loaded Fries, 2 Cold Beverages, and 2 Salted Fudge Brownies.',
    image: '/src/assets/images/double-smash-burger.webp',
    imageAlt: 'The Crave Box for Two',
  },
  {
    id: 'italian-comfort-night',
    name: 'Italian Comfort Night',
    occasion: 'Family',
    occasionLabel: 'Family Spread',
    badge: 'Weekend Feast',
    badgeTone: 'gold',
    price: 1499,
    description:
      '1 Firehouse Pepperoni Pie, 1 Truffle Penne Alfredo, 1 Baked Lasagna, 4 Garlic Breads, and 2 Tiramisus.',
    image: '/src/assets/images/freshly-baked-pepperoni-pizza.webp',
    imageAlt: 'Italian Comfort Night',
  },
  {
    id: 'midday-melt-and-sip',
    name: 'Midday Melt & Sip',
    occasion: 'Solo',
    occasionLabel: '11 AM – 3 PM',
    badge: 'Solo Lunch',
    badgeTone: 'gold',
    price: 569,
    description:
      '1 Crispy Chicken Club Melt, 1 Half Loaded Fries, and 1 Chilled Cold Brew or Blood Orange Fizz.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCtrgNEJp1bsB_R3ehZ8C_qmc9HsSO6crkQcV-OZI1kDq9jI422vS_yBosSzmEYniiV83NYcB51WeJHgyhNgCLchy6Ca5MlE8MyDCB3DD1hf2M7pPSZKOGCLlV1Xi_ghhQGBGqNEyMbrMKkP2hno6FKO6---UQP7AX9gbFu1uL7tLfbCjla5KcaHv1ICRdWfoJTw-2WTmALEd2xZAAhXkD5OrudTMtF5u9euIrqfGBYeKt0YQhPGg6M',
    imageAlt: 'Midday Melt and Sip',
  },
  {
    id: 'pasta-garlic-bread-duo',
    name: 'Pasta & Garlic Bread Duo',
    occasion: 'For Two',
    occasionLabel: 'Date Night Classic',
    badge: 'Save 19%',
    badgeTone: 'red',
    price: 999,
    description:
      '1 Truffle Garlic Penne Alfredo, 1 Spicy Vodka Rigatoni, and 1 Roasted Garlic Cheese Loaf to share.',
    image: '/src/assets/images/creamy-garlic-penne-alfredo.webp',
    imageAlt: 'Pasta and Garlic Bread Duo',
  },
  {
    id: 'sweet-finale-dessert-box',
    name: 'Sweet Finale Dessert Box',
    occasion: 'For Two',
    occasionLabel: 'Dessert Box',
    price: 639,
    description:
      '2 Espresso Mascarpone Tiramisus, 2 Salted Fudge Walnut Brownies, and 2 Vanilla Bean Cold Brews.',
    image: '/src/assets/images/espresso-mascarpone-tiramisu.webp',
    imageAlt: 'Sweet Finale Dessert Box',
  },
  {
    id: 'office-party-spread',
    name: 'Office & Party Spread (6–8 Guests)',
    occasion: 'Party',
    occasionLabel: '6–8 Guests • Ready for Sharing',
    badge: 'Save 25% • Group Feast',
    badgeTone: 'red',
    price: 2999,
    description:
      '4 Smash Burgers, 2 Stone-Baked Pizzas, 2 Large Loaded Fries, 8 Garlic Breads, and 6 Assorted Desserts—packed hot for team lunches and house parties.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDEKunQ84fOuSjQv5iqyJzabSvbBEuAY-NQ1rtQ3TCb0RFctDA7yb303Rqjd0eP4C7sK6y6Af82pMLUQHrsIOfhmssR8CZxps3N6sL82lsrbPvgldtJQqazhdbGk00ThrINfU7tugSIa7P6sIosv4_8wFy5rG8E-fisV1DegacMLPtz0dI6nWIv2BDxoLdxZ8vFsen3Io-dzLNgJCbTuBtpS1dZr8tP_qzKZu84WtZBMZP25ayeJRKKceFG',
    imageAlt: 'Office and Party Spread',
  },
];

export const WEEKEND_DROP_OFFER: OffersComboItem = {
  id: 'late-night-fries-brownie-drop',
  name: 'Late-Night Fries & Brownie Drop',
  occasion: 'For Two',
  occasionLabel: 'Friday – Sunday • 7:00 PM to 11:30 PM',
  price: 699,
  description:
    'Order Peri-Peri Smash Fries, two Biscoff Swirl Blondie Brownies, and two Sparkling Blood Orange Fizzes for ₹699—baked and fried fresh to order.',
  image: '/src/assets/images/loaded-cheddar-fries.webp',
  imageAlt: 'Peri-Peri Smash Fries',
  secondaryImage:
    'https://lh3.googleusercontent.com/aida/ALJJyrB4Jd-iHFPUgfgD3A7PDxCBMS7Ag7EJAo_U47pUO0iqf9lQ8stGbfoGq221a3Us6pBTDm_RoYW_mjelWq1J1JS3UuBugXEuHw-69XcekHRAzBguWD5zY1MHMBFBsGN1uQZMqSJs7a1L6GzxaAnIfUCcn6zAK84q-6bZMc_Z89IgxAKs4Nn3O54E0ULlVpGKxq0vs1TMzVhjOtw-fFyhCNtL8LALlBcrgtbuG4vS1Zo4ZNcUbYDN',
  secondaryImageAlt: 'Biscoff Swirl Blondie Brownies',
};

export interface BlogDispatchCard {
  id: string;
  category: 'Packaging' | 'Desserts' | 'Ingredients';
  badgeLabel: string;
  meta: string;
  title: string;
  excerpt: string;
  author: string;
  image: string;
  imageAlt: string;
  targetPage: PageRoute;
}

export const BLOG_COVER_STORY = {
  id: 'smash-burger-lace-edges',
  category: 'Kitchen Craft',
  readTime: '4 min read',
  title: 'Why Lace-Crisp Edges Make a Better Smash Burger',
  excerpt:
    'The 450°F flat-top temperature, 80/20 chuck-brisket blend, and clarified-butter brioche seal behind our bestselling double smash.',
  author: 'Chef Aarav Mehta',
  datePublished: '2026-12-18',
  publishedLabel: 'Dec 18, 2026',
  image:
    'https://lh3.googleusercontent.com/aida/ALJJyrCqAER1RgRFqR6ry0hn76bfifDKtguCLhael1LBNdegQrOh3eeyfvNWsEoW3nI0GL6Si8g6mu4VaywmGoRR69RnWDwG5lHuY-xhOGUyLlRqti8bsU_QmOIxUJXbfaMfpaa9wwMckuH0d9l4Mh3lsDKhoDqNLrK4ODnas-Q-7IWrw_CItYrdp7DL5oHxGyzP_etQNDXGprynHRPVG_qYUNPnLyMhwaF3qdLVB_hmN_6vNncXPfQ',
  imageAlt: 'Double smash burger with crisp lace edges seared fresh at The Crave Club',
};

export const BLOG_DISPATCHES: BlogDispatchCard[] = [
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

