import { siteConfig } from '../config/site';
import { messages, type Lang } from '../i18n';
import type { Product } from '../types/product';

export interface OrderSelection {
  product: Product;
  colorId?: string;
  optionChoiceId?: string;
}

/**
 * The one place prices are formatted: always 3 decimals, e.g. "48.500 DT".
 * Undefined → "Price on request" in the given language.
 */
export const formatPrice = (value: number | undefined, lang: Lang) =>
  value === undefined ? messages[lang].product.priceOnRequest : `${value.toFixed(3)} DT`;

/**
 * Price of a product for the current selection. Undefined = on request.
 * The selected option choice (e.g. strap) wins, then the selected color, then the product price.
 */
export function getPrice(product: Product, optionChoiceId?: string, colorId?: string): number | undefined {
  const choice = product.option?.choices.find((c) => c.id === optionChoiceId);
  if (choice) return choice.price;
  const color = product.colors?.find((c) => c.id === colorId);
  return color?.price ?? product.price;
}

export function buildOrderMessage({ product, colorId, optionChoiceId }: OrderSelection, lang: Lang): string {
  const t = messages[lang].order;
  const color = product.colors?.find((c) => c.id === colorId) ?? (product.colors?.length === 1 ? product.colors[0] : undefined);
  const choice = product.option?.choices.find((c) => c.id === optionChoiceId);
  const price = getPrice(product, optionChoiceId, color?.id);

  const line = (label: string, value: string) => `• ${label}${t.separator}${value}`;

  const lines = [t.greeting(siteConfig.brandName), t.intro, '', line(t.product, product.name[lang])];
  if (color) lines.push(line(t.color, color.name[lang]));
  if (product.option && choice) lines.push(line(product.option.label[lang], choice.label[lang]));
  lines.push(line(t.price, price === undefined ? t.askPrice : formatPrice(price, lang)));
  lines.push('', t.confirm);
  return lines.join('\n');
}

/** WhatsApp number as digits only, or '' when not configured. */
export function getWhatsAppNumber(): string {
  return siteConfig.whatsappNumber.replace(/\D/g, '');
}

export function getWhatsAppUrl(message?: string): string | null {
  const number = getWhatsAppNumber();
  if (number.length < 8) return null;
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

/** Instagram username, accepting "name", "@name" or a full profile link. */
export function getInstagramUsername(): string {
  const raw = siteConfig.instagramUsername.trim();
  const fromUrl = raw.match(/instagram\.com\/([^/?#]+)/i)?.[1];
  return (fromUrl ?? raw).replace(/^@/, '').replace(/\/$/, '');
}

export function getInstagramProfileUrl(): string | null {
  const user = getInstagramUsername();
  return user ? `https://www.instagram.com/${user}/` : null;
}

/** Opens a direct-message conversation on Instagram. */
export function getInstagramDmUrl(): string | null {
  const user = getInstagramUsername();
  return user ? `https://ig.me/m/${user}` : null;
}

export type OrderChannel = 'whatsapp' | 'instagram' | 'none';

export function getOrderChannel(): OrderChannel {
  if (getWhatsAppUrl()) return 'whatsapp';
  if (getInstagramDmUrl()) return 'instagram';
  return 'none';
}
