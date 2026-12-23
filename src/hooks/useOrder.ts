import { useCallback } from 'react';
import { useI18n } from '@/i18n/LanguageProvider';
import { buildOrderMessage, getInstagramDmUrl, getWhatsAppUrl, type OrderSelection } from '@/utils/order';
import { useToast } from './useToast';

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * Sends an order in the current language: WhatsApp (pre-filled message) when configured,
 * otherwise Instagram DM (message copied to the clipboard).
 */
export function useOrder() {
  const toast = useToast();
  const { lang, t } = useI18n();

  return useCallback(
    (selection: OrderSelection) => {
      const message = buildOrderMessage(selection, lang);

      const whatsapp = getWhatsAppUrl(message);
      if (whatsapp) {
        window.open(whatsapp, '_blank', 'noopener,noreferrer');
        return;
      }

      const instagram = getInstagramDmUrl();
      if (instagram) {
        // Open the tab synchronously (inside the click) so popup blockers allow it.
        window.open(instagram, '_blank', 'noopener,noreferrer');
        void copyToClipboard(message).then((copied) =>
          toast(copied ? t.order.copied : t.order.instagramFallback(selection.product.name[lang]), 'success'),
        );
        return;
      }

      toast(t.order.comingSoon);
    },
    [toast, lang, t],
  );
}
