import { LanguageProvider, useI18n } from '@/i18n/LanguageProvider';
import { ToastProvider } from '@/hooks/useToast';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { HomePage } from '@/pages/HomePage';

function Site() {
  const { t } = useI18n();
  return (
    <ToastProvider>
      <a href="#collection" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-full focus:bg-burgundy focus:px-4 focus:py-2 focus:text-cream">
        {t.skipToCollection}
      </a>
      <AnnouncementBar />
      <Navbar />
      <main>
        <HomePage />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </ToastProvider>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Site />
    </LanguageProvider>
  );
}
