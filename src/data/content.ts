// Single source of business facts and copy. Every value is taken from ALT's own
// published posts or from third-party listings, as noted. Confirm all of them
// with ALT before public launch (see BUSINESS_RESEARCH.md).

export const business = {
  name: 'ALT BY SYAH',
  statement: 'Same soul. Fresh perspective.',
  positioning: 'Familiar ingredients presented through unexpected culinary approaches.',
  // Source: ALT's Instagram "now open" post and Facebook/Zomato listings.
  lunch: '12:30 PM – 3:30 PM',
  dinner: '7:00 PM – 10:30 PM',
  // Source: ALT's Instagram post. The brief's +91 97119 87495 belongs to Syah (Kasotia Ji Farm).
  phone: '+91 96640 09640',
  phoneHref: 'tel:+919664009640',
  // Source: the brief (not yet found on ALT's published pages). Confirm before launch.
  email: 'altbysyah@gmail.com',
  // Source: Tripadvisor / Zomato / ALT Facebook listing. ALT is "at Manuscript" per its posts.
  addressLines: ['Ground Floor, 104, City Palace Road', 'Bhatiyani Chohatta, Silawatwari', 'Udaipur, Rajasthan 313001'],
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=ALT+BY+SYAH+104+City+Palace+Road+Udaipur',
  instagram: 'https://www.instagram.com/alt_by_syah/',
  parentInstagram: 'https://www.instagram.com/syahudaipur/',
} as const

export const CONFIRM_NOTE =
  'Details gathered from ALT’s published posts and public listings. Confirm before public launch.'

// Dish names as they appear in ALT's published posts. Not a verified menu.
export const observedDishes = [
  'Rocket & Parmesan Pizza',
  'Baked Cheesecake with Acerola Preserves',
  'Coffee Martini',
  'Laal-Maas Pasta',
  'Chilled Chicken',
] as const

// Editorial groupings for the Culinary Atelier (not menu categories).
export const volumes = [
  {
    id: 'pasta',
    title: 'Pasta',
    text: 'Pasta as ALT presents it in its published posts: rich sauces, plated simply.',
    primary: 'pasta-greens',
    secondary: 'skewers',
    alt: 'Pasta with microgreens on a white plate, beside grilled skewers',
    secondaryAlt: 'Skewers with peppers and cheese on a dark surface',
  },
  {
    id: 'fire',
    title: 'From the fire',
    text: 'Skewers and grilled plates, cooked over open flame in ALT’s published footage.',
    primary: 'skewers',
    secondary: 'plating-meat',
    alt: 'Skewers with peppers and cheese on a dark surface',
    secondaryAlt: 'Plated dish with a glossy sauce',
  },
  {
    id: 'plates',
    title: 'Contemporary plates',
    text: 'Composed plates with precise garnish and a restrained palette.',
    primary: 'bw-plating',
    secondary: 'plating-meat',
    alt: 'Black and white close-up of a hand plating food on a white plate',
    secondaryAlt: 'Plated dish with a glossy sauce',
  },
  {
    id: 'unexpected',
    title: 'The unexpected',
    text: 'Familiar ingredients in unexpected forms, seen through a magnifying glass.',
    primary: 'magnifier-table',
    secondary: 'red-cocktail',
    alt: 'A magnifying glass over a dark table of dishes',
    secondaryAlt: 'A red cocktail in a coupe glass',
  },
] as const

export const pastaClub = {
  title: 'Pasta Club',
  text:
    'A campaign ALT published under this name. Shown here as editorial content. It is not confirmed as a current or recurring offering.',
}

export const liquidLab = {
  headline: 'Another way to taste.',
  text:
    'ALT’s published process descriptions include infusion, clarification, fermentation and distillation. No drink names or recipes are shown until ALT confirms them.',
}

export const familiar = {
  headline: 'Familiar. Not ordinary.',
  text: 'Familiar ingredients, presented through unexpected culinary approaches.',
}

export const evening = [
  { src: 'table-glasses', alt: 'A long table set with glassware and linen', caption: 'The table' },
  { src: 'gold-sign', alt: 'The ALT BY SYAH wordmark in brass lettering on a wooden panel', caption: 'The signature' },
  { src: 'courtyard', alt: 'A stone courtyard with a flight of stairs, planters and red banners', caption: 'The courtyard' },
] as const

// Gallery items. Photos are ALT's published imagery. Permission must be confirmed before launch.
export const galleryItems = [
  { src: 'hero-doorway', alt: 'The carved wooden entrance doors and checkered floor', caption: 'The entrance' },
  { src: 'gold-sign', alt: 'The ALT BY SYAH wordmark in brass lettering on a wooden panel', caption: 'Signage' },
  { src: 'courtyard', alt: 'A stone courtyard with a flight of stairs, planters and red banners', caption: 'The courtyard' },
  { src: 'table-glasses', alt: 'A long table set with glassware and linen', caption: 'The table' },
  { src: 'team-kitchen', alt: 'Three kitchen team members in green aprons', caption: 'The kitchen team' },
  { src: 'flame-glass', alt: 'A flame working on the rim of a glass', caption: 'Preparation' },
  { src: 'smoke-glass', alt: 'A glass held in smoke', caption: 'Smoke' },
  { src: 'amber-ice', alt: 'An amber drink poured over ice', caption: 'Amber' },
  { src: 'red-cocktail', alt: 'A red cocktail in a coupe glass', caption: 'Red' },
  { src: 'plating-meat', alt: 'Plated dish with a glossy sauce', caption: 'Plated' },
  { src: 'skewers', alt: 'Skewers with peppers and cheese on a dark surface', caption: 'From the fire' },
  { src: 'pasta-greens', alt: 'Pasta with greens on a plate', caption: 'Greens' },
  { src: 'bw-plating', alt: 'Black and white close-up of a hand plating food on a white plate', caption: 'Hands at work' },
  { src: 'magnifier-table', alt: 'A magnifying glass over a dark table of dishes', caption: 'The table, closer' },
  { src: 'pasta-club-poster', alt: 'The Pasta Club campaign poster in red type on cream paper', caption: 'Pasta Club campaign' },
] as const

export const chapterLinks = [
  { href: '#threshold', label: 'Threshold' },
  { href: '#atelier', label: 'Atelier' },
  { href: '#fire', label: 'Fire' },
  { href: '#laboratory', label: 'Laboratory' },
  { href: '#menu', label: 'Menu' },
  { href: '#evening', label: 'Evening' },
] as const
