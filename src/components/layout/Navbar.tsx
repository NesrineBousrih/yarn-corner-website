import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navSectionIds, siteConfig } from '@/config/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useI18n } from '@/i18n/LanguageProvider';
import { getInstagramProfileUrl } from '@/utils/order';
import { InstagramIcon } from '@/components/ui/BrandIcons';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';

export function Navbar() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(navSectionIds);
  const instagram = getInstagramProfileUrl();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled || open ? 'border-blush bg-cream/90 shadow-[0_6px_24px_-18px_rgb(118_47_70/0.35)] backdrop-blur-md' : 'border-transparent bg-cream/70 backdrop-blur-sm'
      }`}
    >
      <nav className="container-page flex h-[72px] items-center justify-between gap-3" aria-label={t.navAria.main}>
        <a href="#home" className="shrink-0" onClick={() => setOpen(false)} aria-label={t.navAria.home(siteConfig.brandName)}>
          <Logo imageClassName="h-14 shadow-soft" sizes="56px" />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navSectionIds.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`relative rounded-full px-3 py-2 text-[15px] whitespace-nowrap transition-colors duration-200 hover:text-burgundy lg:px-4 ${
                  active === id ? 'text-burgundy' : 'text-ink/75'
                }`}
              >
                {t.nav[id]}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 -bottom-0.5 h-px origin-center bg-burgundy transition-transform duration-300 lg:inset-x-4 ${
                    active === id ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            </li>
          ))}
          <li className="ms-2">
            <LanguageSwitcher />
          </li>
          {instagram && (
            <li className="ms-1">
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.navAria.instagram}
                className="grid size-10 place-items-center rounded-full border border-burgundy/20 text-burgundy transition hover:border-burgundy hover:bg-white"
              >
                <InstagramIcon size={18} />
              </a>
            </li>
          )}
        </ul>

        {/* Mobile controls: the language switcher stays visible without opening the menu */}
        <div className="flex items-center gap-1 md:hidden">
          <LanguageSwitcher />
          {instagram && (
            <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label={t.navAria.instagram} className="grid size-10 place-items-center rounded-full text-burgundy">
              <InstagramIcon size={20} />
            </a>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.navAria.closeMenu : t.navAria.openMenu}
            className="grid size-10 place-items-center rounded-full text-burgundy transition hover:bg-petal"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div id="mobile-menu" hidden={!open} className="border-t border-blush bg-cream md:hidden">
        <ul className="container-page flex flex-col py-3">
          {navSectionIds.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3 py-3.5 font-serif text-xl transition hover:bg-petal ${
                  active === id ? 'text-burgundy' : 'text-ink/80'
                }`}
              >
                {t.nav[id]}
                {active === id && <span aria-hidden="true" className="size-1.5 rounded-full bg-burgundy" />}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
