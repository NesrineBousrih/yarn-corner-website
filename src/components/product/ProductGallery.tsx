import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '@/i18n/LanguageProvider';
import { SmartImage } from '@/components/ui/SmartImage';
import { prefersSavingData, preloadImage } from '@/utils/preload';
import type { ImageFit, ProductImage } from '@/types/product';

interface ProductGalleryProps {
  images: ProductImage[];
  /** Alt text of the product (already translated). */
  alt: string;
  /** Accessible name of the gallery, e.g. the product name. */
  name: string;
  /** Default framing; a photo given as { src, fit, position } overrides it. */
  fit?: ImageFit;
  position?: string;
  /** Display width of the photos (see imageSizes in utils/images). */
  sizes: string;
  /** Changes when the set of photos changes (color, shape…): the gallery then goes back to the first photo. */
  resetKey: string;
  /** True when the card is near the screen: the next photo is then loaded in advance. */
  preload: boolean;
  /** Called when the photo on screen has loaded. */
  onImageLoad?: () => void;
}

const SWIPE_THRESHOLD = 40;

/** Photo layer with the card's gentle hover zoom (the controls stay still). */
const zoomLayer = 'absolute inset-0 transition duration-700 ease-out group-hover:scale-[1.04]';

/**
 * Product photos with arrows, dots, swipe (mobile) and arrow keys.
 * With a single photo, no controls are shown.
 * The photo element stays the same when the photos change (color, shape, next photo), so the old
 * photo stays visible until the new one is ready: never a blank card.
 */
export function ProductGallery({ images: rawImages, alt, name, fit, position, sizes, resetKey, preload, onImageLoad }: ProductGalleryProps) {
  const { t, dir } = useI18n();
  const images = rawImages.map((img) => (typeof img === 'string' ? { src: img, fit, position } : { fit, position, ...img }));
  const [index, setIndex] = useState(0);
  const [lastResetKey, setLastResetKey] = useState(resetKey);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);
  const total = images.length;

  // New set of photos (other color or shape): back to the first photo.
  let wantedIndex = index;
  if (resetKey !== lastResetKey) {
    setLastResetKey(resetKey);
    setIndex(0);
    wantedIndex = 0;
  }
  const current = Math.min(wantedIndex, Math.max(total - 1, 0));
  const currentSrc = images[current]?.src;
  const nextSrc = total > 1 ? images[(current + 1) % total].src : undefined;

  // Once the photo on screen has loaded, load the next one in the background.
  useEffect(() => {
    if (preload && nextSrc && loadedSrc === currentSrc && !prefersSavingData()) preloadImage(nextSrc, sizes);
  }, [preload, nextSrc, loadedSrc, currentSrc, sizes]);

  /** Starts loading a photo as soon as the customer points at or touches its control. */
  const warm = (i: number) => {
    if (total > 1) preloadImage(images[((i % total) + total) % total].src, sizes, 'high');
  };

  const photo = (
    <div className={zoomLayer}>
      <SmartImage
        src={currentSrc}
        alt={total > 1 ? t.gallery.photoAlt(alt, current + 1, total) : alt}
        fit={images[current]?.fit}
        position={images[current]?.position}
        sizes={sizes}
        onLoad={() => {
          setLoadedSrc(currentSrc ?? null);
          onImageLoad?.();
        }}
      />
    </div>
  );

  if (total <= 1) return <div className="absolute inset-0">{photo}</div>;

  const go = (step: number) => setIndex((i) => (Math.min(i, total - 1) + step + total) % total);

  // In right-to-left reading, "next" is towards the left.
  const forwardKey = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
  const backKey = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === forwardKey) go(1);
    else if (e.key === backKey) go(-1);
    else return;
    e.preventDefault();
  };

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    warm(current + 1);
    warm(current - 1);
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStartX.current;
    touchStartX.current = null;
    const end = e.changedTouches[0]?.clientX;
    if (start === null || end === undefined) return;
    const dx = end - start;
    if (Math.abs(dx) < SWIPE_THRESHOLD) return;
    // Swiping towards the reading start shows the next photo.
    const towardsStart = dir === 'rtl' ? dx > 0 : dx < 0;
    go(towardsStart ? 1 : -1);
  };

  const arrowClass =
    'absolute top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-burgundy shadow-soft backdrop-blur-sm transition hover:bg-white focus-visible:bg-white';

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={t.gallery.label(name)}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="absolute inset-0 touch-pan-y"
    >
      {photo}

      <button
        type="button"
        onClick={() => go(-1)}
        onPointerEnter={() => warm(current - 1)}
        onPointerDown={() => warm(current - 1)}
        aria-label={t.gallery.previous}
        className={`${arrowClass} start-3`}
      >
        <ChevronLeft size={18} className="rtl:-scale-x-100" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        onPointerEnter={() => warm(current + 1)}
        onPointerDown={() => warm(current + 1)}
        aria-label={t.gallery.next}
        className={`${arrowClass} end-3`}
      >
        <ChevronRight size={18} className="rtl:-scale-x-100" />
      </button>

      <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5">
        {images.map(({ src }, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(i)}
            onPointerEnter={() => warm(i)}
            onPointerDown={() => warm(i)}
            aria-label={t.gallery.goTo(i + 1, total)}
            aria-current={i === current ? 'true' : undefined}
            className="grid size-6 place-items-center rounded-full"
          >
            <span
              aria-hidden="true"
              className={`block h-2 rounded-full shadow-[0_0_0_1px_rgb(118_47_70/0.15)] transition-all duration-300 ${
                i === current ? 'w-5 bg-burgundy' : 'w-2 bg-white/90'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
