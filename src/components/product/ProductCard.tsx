import { useEffect, useRef, useState, type RefObject } from 'react';
import { ShoppingBag } from 'lucide-react';
import type { Product, ProductImage } from '@/types/product';
import { imageSizes } from '@/utils/images';
import { prefersSavingData, preloadImage, preloadInOrder } from '@/utils/preload';
import { useI18n } from '@/i18n/LanguageProvider';
import { formatPrice, getOrderChannel, getPrice } from '@/utils/order';
import { useOrder } from '@/hooks/useOrder';
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';
import { ColorSelector } from './ColorSelector';
import { OptionSelector } from './OptionSelector';
import { ProductGallery } from './ProductGallery';

interface ProductCardProps {
  product: Product;
  /** Wide layout (photo on one side, details on the other) from tablet size up. Used when a category has one product. */
  wide?: boolean;
}

export function ProductCard({ product, wide = false }: ProductCardProps) {
  const { lang, t, tr } = useI18n();
  const [colorId, setColorId] = useState(product.colors?.[0]?.id);
  const [optionChoiceId, setOptionChoiceId] = useState(product.option?.choices[0]?.id);
  const placeOrder = useOrder();

  const colors = product.colors ?? [];
  const selectedColor = colors.find((c) => c.id === colorId);
  const selectedChoice = product.option?.choices.find((c) => c.id === optionChoiceId);
  const images = photosFor(product, colorId, optionChoiceId);
  // Going back to the first photo when the photos change: on a color change, and on a choice
  // change only for choices that have their own photos (the clutch strap does not reset it).
  const galleryKey = `${colorId ?? 'default'}|${selectedChoice?.images ? selectedChoice.id : ''}`;
  const sizes = wide ? imageSizes.wide : imageSizes.card;

  // Load in advance the first photo of every other color, model or shape, once the card is near
  // the screen and its own photo has loaded (not on Data Saver). Far away cards load nothing.
  const cardRef = useRef<HTMLElement>(null);
  const near = useNearScreen(cardRef);
  const [photoLoaded, setPhotoLoaded] = useState(false);
  useEffect(() => {
    if (!near || !photoLoaded || prefersSavingData()) return;
    const others = [
      ...colors.map((c) => firstSrc(photosFor(product, c.id, optionChoiceId))),
      ...(product.option?.choices ?? []).map((ch) => firstSrc(photosFor(product, colorId, ch.id))),
    ];
    let cancelled = false;
    preloadInOrder(others, sizes, () => cancelled);
    return () => {
      cancelled = true;
    };
  }, [near, photoLoaded, colorId, optionChoiceId, sizes]);
  /** The customer points at or touches a color or option: start loading its photo right away. */
  const warmColor = (id: string) => preloadImage(firstSrc(photosFor(product, id, optionChoiceId)), sizes, 'high');
  const warmChoice = (id: string) => preloadImage(firstSrc(photosFor(product, colorId, id)), sizes, 'high');
  const description = selectedColor?.description ?? product.description;
  const price = getPrice(product, optionChoiceId, colorId);
  const priceText = formatPrice(price, lang);
  const channel = getOrderChannel();
  const name = tr(product.name);

  const imageAlt = selectedColor && colors.length > 1 ? t.product.imageAlt(name, tr(selectedColor.name)) : name;

  return (
    <article
      ref={cardRef}
      className={`group flex flex-col overflow-hidden rounded-[1.75rem] border border-blush/70 bg-white shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-lift ${
        wide ? 'md:flex-row' : ''
      }`}
    >
      <div className={`relative aspect-[4/5] overflow-hidden bg-petal ${wide ? 'md:aspect-auto md:min-h-[34rem] md:w-2/5 md:shrink-0' : ''}`}>
        <ProductGallery
          resetKey={galleryKey}
          sizes={sizes}
          preload={near}
          onImageLoad={() => setPhotoLoaded(true)}
          images={images}
          alt={imageAlt}
          name={name}
          fit={product.imageFit}
          position={product.imagePosition}
        />
        <span className="pointer-events-none absolute top-4 start-4 z-10 rounded-full bg-white/85 px-3 py-1 text-[11px] tracking-[0.16em] text-burgundy uppercase backdrop-blur-sm">
          {t.categoryBadge[product.category]}
        </span>
      </div>

      <div className={`flex flex-1 flex-col gap-5 p-6 ${wide ? 'md:justify-center md:gap-6 md:p-10 lg:p-12' : ''}`}>
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-2xl leading-tight font-semibold text-ink">{name}</h3>
            {price === undefined ? (
              <p className="shrink-0 rounded-full bg-petal px-3 py-1 text-xs font-medium tracking-wide text-burgundy">{priceText}</p>
            ) : (
              <p dir="ltr" className="shrink-0 font-serif text-2xl font-semibold whitespace-nowrap text-burgundy" aria-live="polite">
                {priceText}
              </p>
            )}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted" aria-live="polite">{tr(description)}</p>
        </div>

        {colors.length > 1 && <ColorSelector productId={product.id} colors={colors} value={colorId} onChange={setColorId} onPreview={warmColor} />}

        {colors.length === 1 && (
          <p className="flex items-center gap-2 text-xs tracking-[0.18em] text-muted uppercase">
            {t.product.colorLabel}
            <span aria-hidden="true" className="size-4 rounded-full border border-black/10" style={{ background: colors[0].swatch }} />
            <span className="font-medium tracking-normal text-ink normal-case">{tr(colors[0].name)}</span>
          </p>
        )}

        {product.option && (
          <OptionSelector productId={product.id} option={product.option} value={optionChoiceId} onChange={setOptionChoiceId} onPreview={warmChoice} />
        )}

        <button
          type="button"
          onClick={() => placeOrder({ product, colorId, optionChoiceId })}
          className={`btn-primary w-full ${wide ? 'mt-auto md:mt-2' : 'mt-auto'}`}
        >
          {channel === 'whatsapp' ? <WhatsAppIcon size={18} /> : channel === 'instagram' ? <InstagramIcon size={18} /> : <ShoppingBag size={18} strokeWidth={1.75} />}
          <span>
            {t.product.orderNow}
            {price !== undefined && (
              <>
                {' · '}
                <bdi dir="ltr" className="whitespace-nowrap">{priceText}</bdi>
              </>
            )}
          </span>
        </button>
      </div>
    </article>
  );
}

/** Photos of a product for a color and option: a choice with its own photos (e.g. a shape) wins, then the color, then the product. */
function photosFor(product: Product, colorId?: string, choiceId?: string): ProductImage[] {
  const choice = product.option?.choices.find((c) => c.id === choiceId);
  const color = product.colors?.find((c) => c.id === colorId);
  return choice?.images ?? color?.images ?? product.images ?? [];
}

function firstSrc(images: ProductImage[]): string | undefined {
  const first = images[0];
  return typeof first === 'string' ? first : first?.src;
}

/** Becomes true (and stays true) once the element is within about one screen of the viewport. */
function useNearScreen(ref: RefObject<HTMLElement | null>): boolean {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    if (typeof IntersectionObserver === 'undefined') {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: '50% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, near]);
  return near;
}
