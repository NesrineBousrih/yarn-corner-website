import { getSrcSet, resolveImage } from './images';

/** Images loaded in advance, kept here so the browser keeps them ready in memory. */
const preloaded = new Map<string, { img: HTMLImageElement; ready: Promise<void> }>();

/** True when the phone asks to save data (Data Saver / Lite mode): no background preloading then. */
export function prefersSavingData(): boolean {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return connection?.saveData === true;
}

/**
 * Downloads and decodes a photo in the background, with the same srcset and sizes as the
 * <img> that will show it, so the browser picks the same file and never downloads it twice.
 * Resolves when the photo is ready (or failed); calling it again for the same photo is free.
 */
export function preloadImage(src: string | undefined, sizes: string, priority: 'low' | 'high' = 'low'): Promise<void> {
  const resolved = resolveImage(src);
  if (!resolved) return Promise.resolve();
  const srcSet = getSrcSet(resolved);
  const key = `${resolved}|${srcSet ? sizes : ''}`;
  const existing = preloaded.get(key);
  if (existing) return existing.ready;

  const img = new Image();
  img.decoding = 'async';
  img.fetchPriority = priority;
  if (srcSet) {
    img.sizes = sizes;
    img.srcset = srcSet;
  }
  img.src = resolved;
  const ready = img.decode().then(
    () => undefined,
    () => {
      preloaded.delete(key); // allow a retry later
    },
  );
  // The element stays in the map so its decoded picture stays in memory.
  preloaded.set(key, { img, ready });
  return ready;
}

/** Preloads photos one after another (so they do not slow down the photos on screen). */
export async function preloadInOrder(srcs: (string | undefined)[], sizes: string, isCancelled: () => boolean): Promise<void> {
  for (const src of srcs) {
    if (isCancelled()) return;
    await preloadImage(src, sizes);
  }
}
