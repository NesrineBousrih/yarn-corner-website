import { siteConfig } from '@/config/site';
import { useI18n } from '@/i18n/LanguageProvider';
import { getWhatsAppUrl } from '@/utils/order';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';

/** Floating contact button — only appears once a WhatsApp number is configured. */
export function FloatingWhatsApp() {
  const { t } = useI18n();
  const url = getWhatsAppUrl(t.whatsapp.question(siteConfig.brandName));
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.chatAria}
      className="group fixed end-4 bottom-5 z-40 flex items-center gap-2 rounded-full bg-burgundy p-3.5 text-cream shadow-lift transition duration-300 hover:-translate-y-0.5 hover:bg-burgundy-dark sm:end-6 sm:bottom-6"
    >
      <WhatsAppIcon size={24} />
      <span className="hidden pe-1 text-sm font-medium sm:inline">{t.whatsapp.chat}</span>
    </a>
  );
}
