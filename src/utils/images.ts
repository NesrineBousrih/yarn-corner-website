import manifest, { srcsets } from 'virtual:image-manifest';

const available = new Set(manifest);
const EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.avif'];

/**
 * Returns the real path of an image if it exists in /public, otherwise undefined.
 * "/images/hero/hero.jpg" also matches hero.png, hero.webp, etc.
 */
export function resolveImage(path?: string): string | undefined {
  if (!path) return undefined;
  if (available.has(path)) return path;
  const base = path.replace(/\.[a-z0-9]+$/i, '');
  for (const ext of EXTENSIONS) {
    const candidate = base + ext;
    if (available.has(candidate)) return candidate;
  }
  return undefined;
}

/** Small WebP versions of a photo (made by `npm run images`) as a srcset; undefined if there are none. */
export function getSrcSet(resolvedPath?: string): string | undefined {
  return resolvedPath ? srcsets[resolvedPath] : undefined;
}

/**
 * Display width of each kind of photo, for the browser to pick the right small version.
 * They follow the layouts: container max-w-6xl (1152px) with px-5 / sm:px-8 padding.
 */
export const imageSizes = {
  /** Product card in the grid: 1 column, 2 from 640px, 3 from 1024px. */
  card: '(min-width: 1152px) 344px, (min-width: 1024px) calc((100vw - 120px) / 3), (min-width: 640px) calc((100vw - 92px) / 2), calc(100vw - 40px)',
  /** Wide card (category with one product): max 384px wide, photo on 2/5 of the card from 768px. */
  wide: '(min-width: 1152px) 436px, (min-width: 768px) calc((100vw - 64px) * 0.4), (min-width: 424px) 384px, calc(100vw - 40px)',
  /** Homepage photo, at most 26rem wide. */
  hero: '(min-width: 456px) 416px, calc(100vw - 40px)',
  /** "Our favourite piece" photo, at most 32rem wide. */
  favourite: '(min-width: 1152px) 486px, (min-width: 1024px) calc((100vw - 226px) * 0.524), (min-width: 642px) 512px, calc(100vw - 82px)',
} as const;
