/**
 * Textes du site en français (langue par défaut).
 * en.ts et ar.ts doivent avoir exactement les mêmes clés : TypeScript signale toute traduction manquante.
 * Les textes des produits sont dans src/data/products.ts.
 */
export const fr = {
  meta: {
    title: 'Yarn Corner by Nesslem | Sacs et pochettes au crochet faits main en Tunisie',
    description:
      'Yarn Corner by Nesslem : pochettes, sacs et accessoires au crochet, uniques et faits main en Tunisie. Découvrez la collection et commandez par WhatsApp ou Instagram.',
    ogTitle: 'Yarn Corner by Nesslem | Crochet fait main',
    ogDescription: 'Fait main avec amour, créé pour vous. Des pièces uniques au crochet, façonnées en Tunisie.',
    ogLocale: 'fr_FR',
  },
  language: {
    switcherLabel: 'Langue du site',
  },
  location: 'Tunisie',
  skipToCollection: 'Aller à la collection',
  announcement: 'Fait main en Tunisie · Commandez facilement par WhatsApp ou Instagram',

  nav: {
    home: 'Accueil',
    collection: 'Notre collection',
    about: 'À propos',
    contact: 'Contact',
  },
  navAria: {
    main: 'Navigation principale',
    footer: 'Navigation du pied de page',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    home: (brand: string) => `${brand} – Accueil`,
    instagram: 'Suivez-nous sur Instagram',
  },

  hero: {
    titleStart: 'Fait main avec amour,',
    titleEmphasis: 'créé pour vous.',
    subtitle: 'Des pièces uniques au crochet, façonnées avec soin pour ajouter une touche de charme à votre quotidien.',
    cta: 'Découvrir la collection',
    story: 'Notre histoire',
    madeIn: 'Fait main en Tunisie',
    imageAlt: 'Sac bordeaux au crochet fait main par Yarn Corner by Nesslem',
    placeholder: 'Votre pièce préférée ici',
  },

  favourite: {
    eyebrow: 'Tout près de notre cœur',
    title: 'Notre pièce coup de cœur',
    text: "Certaines pièces nous font fondre. Crochetée lentement, maille après maille, celle-ci porte un petit supplément d'amour et résume tout ce que nous aimons dans le fait main.",
    quote: 'Fait main avec amour, créé pour vous.',
    cta: 'Découvrir la collection',
    imageAlt: 'Notre pièce coup de cœur : une pochette bordeaux au crochet',
  },

  collection: {
    eyebrow: 'Notre collection',
    title: 'Des pièces faites pour être aimées',
    intro: 'Chaque pièce est faite main, maille après maille. Choisissez votre préférée, vos options, et commandez en un clic.',
    filterLabel: 'Filtrer par catégorie',
    all: 'Toutes les pièces',
  },
  categories: {
    clutches: 'Pochettes',
    bags: 'Sacs',
    accessories: 'Accessoires',
    baby: 'Bébé',
  },
  categoryBadge: {
    clutches: 'Pochette',
    bags: 'Sac',
    accessories: 'Accessoire',
    baby: 'Bébé',
  },

  product: {
    colorLabel: 'Couleur :',
    priceOnRequest: 'Prix sur demande',
    orderNow: 'Commander',
    imageAlt: (name: string, color: string) => `${name} – ${color}`,
  },
  gallery: {
    label: (name: string) => `Photos : ${name}`,
    previous: 'Photo précédente',
    next: 'Photo suivante',
    goTo: (n: number, total: number) => `Voir la photo ${n} sur ${total}`,
    photoAlt: (alt: string, n: number, total: number) => `${alt} – photo ${n} sur ${total}`,
  },

  order: {
    greeting: (brand: string) => `Bonjour ${brand} ! ♡`,
    intro: "J'aimerais passer une commande :",
    /** Between a label and its value, e.g. "Couleur : Vert". */
    separator: ' : ',
    product: 'Article',
    color: 'Couleur',
    price: 'Prix',
    askPrice: "pourriez-vous m'indiquer le prix ?",
    confirm: 'Pourriez-vous confirmer ma commande ? Merci !',
    copied: 'Les détails de votre commande ont été copiés. Collez-les dans notre discussion Instagram pour finaliser votre commande.',
    instagramFallback: (name: string) => `Dans notre discussion Instagram, indiquez-nous simplement : ${name} et les options choisies.`,
    comingSoon: 'La commande en ligne arrive très bientôt. Merci de votre patience !',
  },

  whatsapp: {
    question: (brand: string) => `Bonjour ${brand} ! J'ai une question.`,
    info: (brand: string) => `Bonjour ${brand} ! J'aimerais avoir quelques informations.`,
    chat: 'Discutez avec nous',
    chatAria: 'Discutez avec nous sur WhatsApp',
  },

  about: {
    eyebrow: 'À propos',
    title: 'Un petit coin de charme fait main',
    paragraph1: (brand: string) =>
      `${brand} est un petit projet de crochet fait main, né de la créativité, de la passion et de l'amour des jolis détails.`,
    paragraph2: 'Chaque pièce est façonnée avec soin pour apporter une touche unique et spéciale à votre quotidien.',
    quote: '« Fait main en Tunisie, avec amour. »',
    values: [
      { title: 'Fait avec amour', text: 'Créé avec passion et attention à chaque détail.' },
      { title: 'Pièces uniques', text: 'Un petit quelque chose de spécial pour votre quotidien.' },
      { title: 'Fait main en Tunisie', text: 'Façonné à la main, maille après maille.' },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Au plaisir de vous lire',
    intro: 'Pour une commande, une question ou simplement parler de vos couleurs préférées, envoyez-nous un message.',
    instagram: 'Instagram',
    instagramSoon: 'Lien bientôt disponible',
    follow: 'Suivez-nous',
    whatsapp: 'WhatsApp',
    whatsappSoon: 'Bientôt disponible',
    chat: 'Discutez avec nous',
    locationTitle: 'Localisation',
    locationDetail: 'Fait main en Tunisie',
  },

  footer: {
    tagline: 'Des pièces uniques au crochet, façonnées avec soin en Tunisie.',
    explore: 'Explorer',
    follow: 'Suivre & commander',
    socialSoon: 'Nos réseaux arrivent bientôt.',
    madeWithLove: 'Fait avec amour',
    by: 'par',
  },

  image: {
    comingSoon: 'Photo bientôt disponible',
    comingSoonAria: (alt: string) => `${alt} (photo bientôt disponible)`,
  },
  toast: {
    close: 'Fermer la notification',
  },
};

export type Messages = typeof fr;
