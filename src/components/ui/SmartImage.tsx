import { useEffect, useRef, useState } from 'react';
import { Camera } from 'lucide-react';
import { getSrcSet, resolveImage } from '@/utils/images';
import { useI18n } from '@/i18n/LanguageProvider';

interface SmartImageProps {
  /** Expected path in /public, e.g. "/images/products/blue-bag/product.jpg". */
  src?: string;
  alt: string;
  className?: string;
  /** Load immediately (use for the hero image above the fold). */
  priority?: boolean;
  placeholderLabel?: string;
  /** CSS object-position, e.g. "center 40%". Defaults to center. */
  position?: string;
  /** 'cover' (default) fills the frame; 'contain' shows the whole photo. */
  fit?: 'cover' | 'contain';
  /** Display width for choosing the small WebP version (see imageSizes in utils/images). */
  sizes?: string;
  /** Called when the photo on screen has loaded (also after each change of photo). */
  onLoad?: () => void;
}

interface Layer {
  resolved: string;
  alt: string;
  fit: 'cover' | 'contain';
  position?: string;
  /** The first photo fades in gently, as before. */
  first: boolean;
}

/** Length of the crossfade when the photo changes (keep in sync with duration-150 below). */
const CROSSFADE_MS = 150;

/**
 * Shows the real photo when it exists in /public, otherwise an elegant placeholder.
 * In development the placeholder also shows where to put the photo.
 *
 * When `src` changes (color, model, gallery…), the current photo stays on screen until the new
 * one is loaded and decoded, then a quick crossfade shows it. After several quick changes only
 * the last one appears.
 */
export function SmartImage({ src, alt, className = '', priority, placeholderLabel, position, fit = 'cover', sizes, onLoad }: SmartImageProps) {
  const { t } = useI18n();
  const resolved = resolveImage(src);
  const want: Layer | null = resolved ? { resolved, alt, fit, position, first: false } : null;

  const [shown, setShown] = useState<Layer | null>(() => (want ? { ...want, first: true } : null));
  const [ready, setReady] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);

  const wantRef = useRef(want);
  wantRef.current = want;
  const onLoadRef = useRef(onLoad);
  onLoadRef.current = onLoad;

  // Nothing worth keeping on screen (no photo yet, or it failed): show the new photo directly.
  if (want && (!shown || (failed === shown.resolved && want.resolved !== shown.resolved))) {
    setShown({ ...want, first: true });
  }

  const incoming = want && shown && want.resolved !== shown.resolved ? want : null;
  const fading = !!incoming && ready === incoming.resolved;

  // When the new photo is ready, let the crossfade run, then keep only the new photo.
  useEffect(() => {
    if (!fading) return;
    const timer = setTimeout(() => {
      const latest = wantRef.current;
      if (latest) setShown({ ...latest, first: false });
      setReady(null);
      onLoadRef.current?.();
    }, CROSSFADE_MS);
    return () => clearTimeout(timer);
  }, [fading]);

  if (!want || !shown || failed === want.resolved) {
    return <ImagePlaceholder label={placeholderLabel ?? t.image.comingSoon} hint={src} aria={t.image.comingSoonAria(alt)} />;
  }

  // The photo already on screen takes the latest texts and framing when it is the wanted one.
  const current: Layer = shown.resolved === want.resolved ? { ...want, first: shown.first } : shown;
  const layers = incoming ? [current, incoming] : [current];

  const handleLoad = (layer: Layer, img: HTMLImageElement) => {
    if (layer !== incoming) {
      onLoadRef.current?.();
      return;
    }
    // Wait until the picture is decoded so it appears at once, and only if it is still the choice.
    img
      .decode()
      .catch(() => undefined)
      .then(() => {
        if (wantRef.current?.resolved === layer.resolved) setReady(layer.resolved);
      });
  };

  return (
    <div className="relative h-full w-full">
      {layers.map((layer) => {
        const isIncoming = layer === incoming;
        // A photo that does not fill the frame would let the old one show around it: fade that one out.
        const visible = isIncoming ? fading : !(fading && incoming?.fit === 'contain');
        return (
          <img
            key={layer.resolved}
            src={layer.resolved}
            srcSet={getSrcSet(layer.resolved)}
            sizes={getSrcSet(layer.resolved) ? sizes : undefined}
            alt={layer.alt}
            aria-hidden={isIncoming && !fading ? true : undefined}
            loading={isIncoming || priority ? 'eager' : 'lazy'}
            decoding="async"
            {...(priority && !isIncoming ? { fetchpriority: 'high' } : {})}
            onLoad={(e) => handleLoad(layer, e.currentTarget)}
            onError={() => setFailed(layer.resolved)}
            style={layer.position ? { objectPosition: layer.position } : undefined}
            className={`absolute inset-0 h-full w-full object-center transition-opacity duration-150 ease-out ${
              layer.fit === 'contain' ? 'object-contain' : 'object-cover'
            } ${layer.first && !incoming ? 'animate-fade-in' : ''} ${visible ? 'opacity-100' : 'opacity-0'} ${className}`}
          />
        );
      })}
    </div>
  );
}

function ImagePlaceholder({ label, hint, aria }: { label: string; hint?: string; aria: string }) {
  return (
    <div
      role="img"
      aria-label={aria}
      className="relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden bg-linear-to-br from-petal via-blush/70 to-petal p-6 text-center"
    >
      {/* soft knit-like dotted texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: 'radial-gradient(circle, rgb(233 169 190 / 0.45) 1px, transparent 1.6px)',
          backgroundSize: '14px 14px',
        }}
      />
      <span className="relative grid size-14 place-items-center rounded-full border border-white/80 bg-white/70 text-burgundy/70 shadow-soft">
        <Camera size={22} strokeWidth={1.5} />
      </span>
      <span className="relative font-serif text-lg text-burgundy/80 italic">{label}</span>
      {import.meta.env.DEV && hint && (
        <code dir="ltr" className="relative max-w-full rounded-md bg-white/70 px-2 py-1 text-[10px] break-all text-muted">
          public{hint}
        </code>
      )}
    </div>
  );
}
