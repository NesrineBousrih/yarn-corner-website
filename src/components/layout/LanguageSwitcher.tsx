import { languages } from '@/i18n';
import { useI18n } from '@/i18n/LanguageProvider';

/** Compact FR / EN / ع pill. The choice is saved in localStorage. */
export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, t, setLang } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.language.switcherLabel}
      className={`flex items-center rounded-full border border-burgundy/20 bg-white/70 p-0.5 ${className}`}
    >
      {languages.map((l) => {
        const active = l.id === lang;
        return (
          <button
            key={l.id}
            type="button"
            lang={l.id}
            onClick={() => setLang(l.id)}
            aria-pressed={active}
            aria-label={l.name}
            title={l.name}
            className={`grid h-8 min-w-8 place-items-center rounded-full px-2 text-[12px] font-medium tracking-[0.08em] transition duration-200 ${
              l.id === 'ar' ? 'font-arabic text-[15px] leading-none' : ''
            } ${active ? 'bg-burgundy text-cream shadow-soft' : 'text-burgundy/75 hover:bg-petal hover:text-burgundy'}`}
          >
            {l.short}
          </button>
        );
      })}
    </div>
  );
}
