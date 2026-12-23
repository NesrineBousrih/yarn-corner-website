import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_LANG, LANG_STORAGE_KEY, dirOf, isLang, messages, type Lang, type Localized, type Messages } from './index';

interface I18n {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  /** Texts of the current language. */
  t: Messages;
  /** Picks the current language from a { fr, en, ar } text. */
  tr: (text: Localized) => string;
  setLang: (lang: Lang) => void;
}

function readStoredLang(): Lang {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (isLang(stored)) return stored;
  } catch {
    // localStorage can be blocked (private mode): fall back to the default.
  }
  return DEFAULT_LANG;
}

function setMeta(selector: string, content: string) {
  document.querySelector(selector)?.setAttribute('content', content);
}

const I18nContext = createContext<I18n | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStoredLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore: the choice still applies for this visit.
    }
  }, []);

  // Keep <html lang/dir>, the page title and the meta description in the chosen language.
  useEffect(() => {
    const t = messages[lang];
    const html = document.documentElement;
    html.lang = lang;
    html.dir = dirOf(lang);
    document.title = t.meta.title;
    setMeta('meta[name="description"]', t.meta.description);
    setMeta('meta[property="og:title"]', t.meta.ogTitle);
    setMeta('meta[property="og:description"]', t.meta.ogDescription);
    setMeta('meta[property="og:locale"]', t.meta.ogLocale);
  }, [lang]);

  const value = useMemo<I18n>(
    () => ({ lang, dir: dirOf(lang), t: messages[lang], tr: (text) => text[lang], setLang }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside <LanguageProvider>');
  return ctx;
}
