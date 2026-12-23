# Yarn Corner by Nesslem: notes for Claude

Website stack: React + TypeScript + Vite + Tailwind 4. The owner works on Windows with PowerShell.
Keep the existing design, colors and components. Texts are in French (default), English and Arabic:
site texts in `src/i18n/{fr,en,ar}.ts`, product texts in `src/data/products.ts` as `{ fr, en, ar }`.
Prices always go through `formatPrice` (3 decimals, e.g. "48.500 DT").

## When the owner says "I have new photos"

- Look in `C:\Users\ASUS\Downloads` yourself. Never ask for a path or ask them to copy a file.
- Match photos by file name, allowing typos and French/English names
  (e.g. "butgundy" = burgundy, "bleu ciel" = sky blue, "ceinture" = belt). Names are not always
  written the same way ("greenbag(1)", "green bag (2)", "green bag(4)" are the same product).
- "(1)", "(2)", "(3)"… in a photo name is its order in the gallery, with or without spaces:
  (1) = main photo `product.jpg`, (2) = `product-2.jpg`, (3) = `product-3.jpg`, and so on.
  A name without a number is the main photo.
- Open and look at each photo before using it. Ignore every other file in Downloads.
- COPY, never move, rename or delete the originals.
- Product already exists: replace its photo in `public/images/products/<product>/product.jpg`
  (next photos: `product-2.jpg`, `product-3.jpg`…; per color: `<product>/<color>/product.jpg`).
  A collage of several pictures is shown whole: `{ src, fit: 'contain' }` in `images`.
- Product does not exist: create it in `src/data/products.ts` (same folder style), describe only
  what is visible in the photo, translate it into fr/en/ar, and ask the owner only for a missing price.
- Then run `npm run build` and check the site.

## Photo loading (keep it fast on phones)

- Only `public/images/` is edited by hand. `scripts/optimize-images.mjs` (runs before `dev` and
  `build`) makes WebP versions in `public/generated/` (not committed, content-hashed names, cached
  one year by `vercel.json`). Never reference `public/generated/` paths directly in code.
- Photos are shown with `SmartImage` (srcset + `sizes`); keep passing the right `sizes` for new layouts.
- Cards preload their other color/option/gallery photos near the screen (`src/utils/preload.ts`),
  except with data saver on. Photo changes crossfade in 150 ms, never showing an empty card.
