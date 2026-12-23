import { ar } from './ar';
import { en } from './en';
import { fr, type Messages } from './fr';

export type { Messages };

export type Lang = 'fr' | 'en' | 'ar';

/** A text written in every language, e.g. a product name: { fr: '…', en: '…', ar: '…' }. */
export type Localized = Record<Lang, string>;

export const DEFAULT_LANG: Lang = 'fr';
export const LANG_STORAGE_KEY = 'yarn-corner-lang';

export const messages: Record<Lang, Messages> = { fr, en, ar };

/** Order and labels of the language switcher. `short` is what the button shows. */
export const languages: { id: Lang; short: string; name: string; dir: 'ltr' | 'rtl' }[] = [
  { id: 'fr', short: 'FR', name: 'Français', dir: 'ltr' },
  { id: 'en', short: 'EN', name: 'English', dir: 'ltr' },
  { id: 'ar', short: 'ع', name: 'العربية', dir: 'rtl' },
];

export const isLang = (value: unknown): value is Lang => value === 'fr' || value === 'en' || value === 'ar';

export const dirOf = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');
