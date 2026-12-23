/**
 * ============================================================
 *  SITE SETTINGS — edit this file to configure your contacts
 * ============================================================
 *
 *  whatsappNumber:
 *    Your WhatsApp number in international format, digits only.
 *    Tunisia example: '216' followed by your 8-digit number → '21612345678'
 *    Leave '' (empty) while not configured: orders then go to Instagram.
 *
 *  instagramUsername:
 *    Your Instagram username WITHOUT the @, e.g. 'yarncorner.nesslem'
 *    (pasting your full profile link also works).
 *
 *  When both are empty, the "Order Now" buttons show a friendly
 *  "ordering coming soon" message instead of a broken link.
 *
 *  All visible texts (announcement banner, menu, sections…) are in
 *  src/i18n/fr.ts, en.ts and ar.ts.
 */
export const siteConfig = {
  /** Always written in Latin letters, in every language. */
  brandName: 'Yarn Corner by Nesslem',

  /**
   * The public address of the website (no "/" at the end). Used for the link preview on
   * WhatsApp, Instagram and Facebook (og:url, og:image, canonical in index.html).
   * If the site moves to another address (e.g. your own domain), change it only here.
   */
  siteUrl: 'https://yarncorner-bynesslem.vercel.app',
  /** Image shown in the link preview (1200 x 630). */
  shareImage: '/images/share.jpg',

  whatsappNumber: '21654268943',
  /** How the phone number is displayed on the website. */
  phoneDisplay: '+216 54 268 943',
  instagramUsername: 'yarncorner_bynesslem',

  /** Show the announcement banner at the very top of the site (its text is in src/i18n). */
  showAnnouncement: true,

  // Image paths (files live in the /public folder). See README.md.
  logo: '/images/logo/logo.png',
  /** Large photo at the top of the homepage. Put a file at /images/hero/hero.jpg and change this to use it. */
  heroImage: '/images/products/burgundy-bag/product.jpg',
  /** Photo for the "Our Favourite Piece" section. */
  favoriteImage: '/images/favorites/favorite-piece.jpg',
} as const;

/** Sections linked from the menu. Their labels are in src/i18n (nav). */
export const navSectionIds = ['home', 'collection', 'about', 'contact'] as const;
export type NavSectionId = (typeof navSectionIds)[number];
