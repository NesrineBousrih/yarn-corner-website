import type { Messages } from './fr';

/** Website texts in English. Must have exactly the same keys as fr.ts. */
export const en: Messages = {
  meta: {
    title: 'Yarn Corner by Nesslem | Handmade Crochet Bags and Clutches in Tunisia',
    description:
      'Yarn Corner by Nesslem: unique handmade crochet clutches, bags and accessories, carefully handcrafted in Tunisia. Discover our collection and order via WhatsApp or Instagram.',
    ogTitle: 'Yarn Corner by Nesslem | Handmade Crochet',
    ogDescription: 'Handmade with love, made to be yours. Unique crochet pieces handcrafted in Tunisia.',
    ogLocale: 'en_US',
  },
  language: {
    switcherLabel: 'Website language',
  },
  location: 'Tunisia',
  skipToCollection: 'Skip to collection',
  announcement: 'Handmade in Tunisia · Order easily via WhatsApp or Instagram',

  nav: {
    home: 'Home',
    collection: 'Our Collection',
    about: 'About Us',
    contact: 'Contact',
  },
  navAria: {
    main: 'Main navigation',
    footer: 'Footer navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    home: (brand) => `${brand} – Home`,
    instagram: 'Follow us on Instagram',
  },

  hero: {
    titleStart: 'Handmade with love,',
    titleEmphasis: 'made to be yours.',
    subtitle: 'Unique crochet pieces, carefully handcrafted to add a little charm to your everyday life.',
    cta: 'Discover Our Collection',
    story: 'Our story',
    madeIn: 'Handmade in Tunisia',
    imageAlt: 'Burgundy crochet bag handmade by Yarn Corner by Nesslem',
    placeholder: 'Your favorite piece here',
  },

  favourite: {
    eyebrow: 'Close to our hearts',
    title: 'Our Favourite Piece',
    text: 'Some pieces simply steal our hearts. Crocheted slowly, stitch by stitch, this one holds a little extra love, and it reflects everything we adore about handmade details.',
    quote: 'Handmade with love, made to be yours.',
    cta: 'Discover Our Collection',
    imageAlt: 'Our favourite piece: a burgundy crochet clutch',
  },

  collection: {
    eyebrow: 'Our Collection',
    title: 'Pieces made to be loved',
    intro: 'Every piece is handmade, stitch by stitch. Choose your favorite, pick your options, and order in one tap.',
    filterLabel: 'Filter by category',
    all: 'All pieces',
  },
  categories: {
    clutches: 'Clutches',
    bags: 'Bags',
    accessories: 'Accessories',
    baby: 'Baby',
  },
  categoryBadge: {
    clutches: 'Clutch',
    bags: 'Bag',
    accessories: 'Accessory',
    baby: 'Baby',
  },

  product: {
    colorLabel: 'Color:',
    priceOnRequest: 'Price on request',
    orderNow: 'Order Now',
    imageAlt: (name, color) => `${name} – ${color}`,
  },
  gallery: {
    label: (name) => `Photos: ${name}`,
    previous: 'Previous photo',
    next: 'Next photo',
    goTo: (n, total) => `Show photo ${n} of ${total}`,
    photoAlt: (alt, n, total) => `${alt} – photo ${n} of ${total}`,
  },

  order: {
    greeting: (brand) => `Hello ${brand}! ♡`,
    intro: 'I would love to place an order:',
    separator: ': ',
    product: 'Product',
    color: 'Color',
    price: 'Price',
    askPrice: 'could you please tell me the price?',
    confirm: 'Could you please confirm my order? Thank you!',
    copied: 'Your order details were copied. Paste them in our Instagram chat to complete your order.',
    instagramFallback: (name) => `In our Instagram chat, just tell us: ${name} and the options you chose.`,
    comingSoon: 'Online ordering is coming very soon. Thank you for your patience!',
  },

  whatsapp: {
    question: (brand) => `Hello ${brand}! I have a question.`,
    info: (brand) => `Hello ${brand}! I would like some information.`,
    chat: 'Chat with us',
    chatAria: 'Chat with us on WhatsApp',
  },

  about: {
    eyebrow: 'About Us',
    title: 'A little corner of handmade charm',
    paragraph1: (brand) =>
      `${brand} is a small handmade crochet project built with creativity, passion, and love for handmade details.`,
    paragraph2: 'Every piece is carefully crafted to bring something unique and special to your everyday life.',
    quote: '“Handmade in Tunisia, made with love.”',
    values: [
      { title: 'Made with love', text: 'Crafted with passion and care for every detail.' },
      { title: 'Unique pieces', text: 'Something special for your everyday life.' },
      { title: 'Handmade in Tunisia', text: 'Created by hand, one stitch at a time.' },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    title: "We'd love to hear from you",
    intro: 'For orders, questions or a little chat about your favorite colors, send us a message.',
    instagram: 'Instagram',
    instagramSoon: 'Link coming soon',
    follow: 'Follow us',
    whatsapp: 'WhatsApp',
    whatsappSoon: 'Coming soon',
    chat: 'Chat with us',
    locationTitle: 'Location',
    locationDetail: 'Handmade in Tunisia',
  },

  footer: {
    tagline: 'Unique crochet pieces, carefully handcrafted in Tunisia.',
    explore: 'Explore',
    follow: 'Follow & order',
    socialSoon: 'Our social links are coming soon.',
    madeWithLove: 'Made with love',
    by: 'by',
  },

  image: {
    comingSoon: 'Photo coming soon',
    comingSoonAria: (alt) => `${alt} (photo coming soon)`,
  },
  toast: {
    close: 'Close notification',
  },
};
