import type { ReactNode } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { useI18n } from '@/i18n/LanguageProvider';
import { getInstagramProfileUrl, getInstagramUsername, getWhatsAppUrl } from '@/utils/order';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';

interface ContactCardProps {
  icon: ReactNode;
  title: string;
  detail: string;
  /** Phone numbers and @usernames always read left-to-right. */
  detailLtr?: boolean;
  href?: string | null;
  cta?: string;
}

function ContactCard({ icon, title, detail, detailLtr, href, cta }: ContactCardProps) {
  const content = (
    <>
      <span className="grid size-14 place-items-center rounded-full bg-petal text-burgundy transition duration-300 group-hover:bg-burgundy group-hover:text-cream">
        {icon}
      </span>
      <h3 className="mt-6 text-2xl font-semibold text-ink">{title}</h3>
      <p className="mt-1.5 text-sm break-words text-muted" dir={detailLtr ? 'ltr' : undefined}>
        {detail}
      </p>
      {href && cta && (
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-burgundy">
          {cta}
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 rtl:-scale-x-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5"
          />
        </span>
      )}
    </>
  );

  const base = 'group flex flex-col items-center rounded-[1.75rem] border border-blush/70 bg-white p-8 text-center shadow-soft';
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} transition duration-300 hover:-translate-y-1 hover:shadow-lift`}>
      {content}
    </a>
  ) : (
    <div className={base}>{content}</div>
  );
}

export function Contact() {
  const { t } = useI18n();
  const instagram = getInstagramProfileUrl();
  const username = getInstagramUsername();
  const whatsapp = getWhatsAppUrl(t.whatsapp.info(siteConfig.brandName));

  return (
    <section id="contact" className="bg-cream py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title}>
          {t.contact.intro}
        </SectionHeading>

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
          <ContactCard
            icon={<InstagramIcon size={24} />}
            title={t.contact.instagram}
            detail={username ? `@${username}` : t.contact.instagramSoon}
            detailLtr={Boolean(username)}
            href={instagram}
            cta={t.contact.follow}
          />
          <ContactCard
            icon={<WhatsAppIcon size={24} />}
            title={t.contact.whatsapp}
            detail={whatsapp ? siteConfig.phoneDisplay : t.contact.whatsappSoon}
            detailLtr={Boolean(whatsapp)}
            href={whatsapp}
            cta={t.contact.chat}
          />
          <ContactCard icon={<MapPin size={24} strokeWidth={1.6} />} title={t.contact.locationTitle} detail={t.contact.locationDetail} />
        </div>
      </div>
    </section>
  );
}
