import { siteConfig } from '@/config/site';
import { useI18n } from '@/i18n/LanguageProvider';

export function AnnouncementBar() {
  const { t } = useI18n();
  if (!siteConfig.showAnnouncement || !t.announcement) return null;
  return (
    <div className="bg-burgundy px-4 py-2.5 text-center text-xs tracking-[0.14em] text-cream/95 sm:text-[13px]">
      <span aria-hidden="true" className="me-2 text-soft-rose">♡</span>
      {t.announcement}
    </div>
  );
}
