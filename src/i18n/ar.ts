import type { Messages } from './fr';

/** نصوص الموقع بالعربية. يجب أن تحتوي على نفس مفاتيح fr.ts تمامًا. */
export const ar: Messages = {
  meta: {
    title: 'Yarn Corner by Nesslem | حقائب كروشيه مصنوعة يدويًا في تونس',
    description:
      'Yarn Corner by Nesslem: حقائب كلاتش وحقائب وإكسسوارات من الكروشيه، فريدة ومصنوعة يدويًا في تونس. اكتشف مجموعتنا واطلب عبر واتساب أو إنستغرام.',
    ogTitle: 'Yarn Corner by Nesslem | كروشيه مصنوع يدويًا',
    ogDescription: 'صُنعت يدويًا بحب، لتكون لك. قطع فريدة من الكروشيه، مصنوعة في تونس.',
    ogLocale: 'ar_TN',
  },
  language: {
    switcherLabel: 'لغة الموقع',
  },
  location: 'تونس',
  skipToCollection: 'انتقل إلى المجموعة',
  announcement: 'صُنع يدويًا في تونس · اطلب بسهولة عبر واتساب أو إنستغرام',

  nav: {
    home: 'الرئيسية',
    collection: 'مجموعتنا',
    about: 'من نحن',
    contact: 'تواصل معنا',
  },
  navAria: {
    main: 'القائمة الرئيسية',
    footer: 'روابط أسفل الصفحة',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    home: (brand) => `${brand} – الرئيسية`,
    instagram: 'تابعنا على إنستغرام',
  },

  hero: {
    titleStart: 'صُنعت يدويًا بحب،',
    titleEmphasis: 'لتكون لك.',
    subtitle: 'قطع فريدة من الكروشيه، مصنوعة بعناية لتضيف لمسة من السحر إلى يومك.',
    cta: 'اكتشف مجموعتنا',
    story: 'قصتنا',
    madeIn: 'صُنع يدويًا في تونس',
    imageAlt: 'حقيبة كروشيه عنابية مصنوعة يدويًا من Yarn Corner by Nesslem',
    placeholder: 'قطعتك المفضلة هنا',
  },

  favourite: {
    eyebrow: 'الأقرب إلى قلوبنا',
    title: 'قطعتنا المفضلة',
    text: 'بعض القطع تأسر قلوبنا. حِيكت هذه القطعة على مهل، غرزة بعد غرزة، فحملت حبًا إضافيًا وجمعت كل ما نعشقه في التفاصيل اليدوية.',
    quote: 'صُنعت يدويًا بحب، لتكون لك.',
    cta: 'اكتشف مجموعتنا',
    imageAlt: 'قطعتنا المفضلة: حقيبة كلاتش عنابية من الكروشيه',
  },

  collection: {
    eyebrow: 'مجموعتنا',
    title: 'قطع صُنعت لتُحَب',
    intro: 'كل قطعة مصنوعة يدويًا، غرزة بعد غرزة. اختر قطعتك المفضلة وخياراتك، واطلبها بلمسة واحدة.',
    filterLabel: 'تصفية حسب الفئة',
    all: 'كل القطع',
  },
  categories: {
    clutches: 'حقائب كلاتش',
    bags: 'حقائب',
    accessories: 'إكسسوارات',
    baby: 'للمواليد',
  },
  categoryBadge: {
    clutches: 'كلاتش',
    bags: 'حقيبة',
    accessories: 'إكسسوار',
    baby: 'للمواليد',
  },

  product: {
    colorLabel: 'اللون:',
    priceOnRequest: 'السعر عند الطلب',
    orderNow: 'اطلب الآن',
    imageAlt: (name, color) => `${name} – ${color}`,
  },
  gallery: {
    label: (name) => `صور ${name}`,
    previous: 'الصورة السابقة',
    next: 'الصورة التالية',
    goTo: (n, total) => `عرض الصورة ${n} من ${total}`,
    photoAlt: (alt, n, total) => `${alt}، الصورة ${n} من ${total}`,
  },

  order: {
    greeting: (brand) => `مرحبًا ${brand}! ♡`,
    intro: 'أودّ تقديم طلب:',
    separator: ': ',
    product: 'المنتج',
    color: 'اللون',
    price: 'السعر',
    askPrice: 'هل يمكنكم إخباري بالسعر؟',
    confirm: 'هل يمكنكم تأكيد طلبي؟ شكرًا!',
    copied: 'نسخنا تفاصيل طلبك. الصقها في محادثتنا على إنستغرام لإتمام الطلب.',
    instagramFallback: (name) => `في محادثتنا على إنستغرام، أخبرنا فقط: ${name} والخيارات التي اخترتها.`,
    comingSoon: 'الطلب عبر الموقع قريبًا جدًا. شكرًا على صبرك!',
  },

  whatsapp: {
    question: (brand) => `مرحبًا ${brand}! لديّ سؤال.`,
    info: (brand) => `مرحبًا ${brand}! أودّ الحصول على بعض المعلومات.`,
    chat: 'تحدّث معنا',
    chatAria: 'تحدّث معنا على واتساب',
  },

  about: {
    eyebrow: 'من نحن',
    title: 'ركن صغير من سحر الصناعة اليدوية',
    paragraph1: (brand) =>
      `${brand} مشروع صغير للكروشيه اليدوي، وُلد من الإبداع والشغف وحب التفاصيل المصنوعة باليد.`,
    paragraph2: 'كل قطعة تُصنع بعناية لتضيف شيئًا فريدًا ومميزًا إلى حياتك اليومية.',
    quote: '«صُنع يدويًا في تونس، بكل حب.»',
    values: [
      { title: 'مصنوعة بحب', text: 'بشغف وعناية بكل التفاصيل.' },
      { title: 'قطع فريدة', text: 'لمسة مميزة لحياتك اليومية.' },
      { title: 'صُنع يدويًا في تونس', text: 'تُصنع باليد، غرزة بعد غرزة.' },
    ],
  },

  contact: {
    eyebrow: 'تواصل معنا',
    title: 'يسعدنا أن نسمع منك',
    intro: 'للطلبات أو الأسئلة أو مجرد دردشة عن ألوانك المفضلة، أرسل لنا رسالة.',
    instagram: 'إنستغرام',
    instagramSoon: 'الرابط قريبًا',
    follow: 'تابعنا',
    whatsapp: 'واتساب',
    whatsappSoon: 'قريبًا',
    chat: 'تحدّث معنا',
    locationTitle: 'الموقع',
    locationDetail: 'صُنع يدويًا في تونس',
  },

  footer: {
    tagline: 'قطع فريدة من الكروشيه، مصنوعة بعناية في تونس.',
    explore: 'تصفّح',
    follow: 'تابعنا واطلب',
    socialSoon: 'روابط حساباتنا قريبًا.',
    madeWithLove: 'صُنع بحب',
    by: 'من',
  },

  image: {
    comingSoon: 'الصورة قريبًا',
    comingSoonAria: (alt) => `${alt} (الصورة قريبًا)`,
  },
  toast: {
    close: 'إغلاق الإشعار',
  },
};
