/// <reference types="vite/client" />

declare module 'virtual:image-manifest' {
  /** Paths of every image present in public/images, e.g. "/images/hero/hero.jpg". */
  const images: string[];
  export default images;
  /** Small WebP versions of each photo as a srcset, e.g. "/generated/…-480.<hash>.webp 480w, …". */
  export const srcsets: Record<string, string>;
}
