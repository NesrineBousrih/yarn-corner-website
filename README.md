# Yarn Corner by Nesslem — Website

Official website for **Yarn Corner by Nesslem**, handmade crochet pieces from Tunisia.

**Stack:** React 18 · TypeScript · Vite 6 · Tailwind CSS 4 · Lucide icons

---

## 1. Run the website (Windows PowerShell)

Open PowerShell and run:

```powershell
cd C:\Users\ASUS\yarn-corner-website   # go to the project folder
npm run dev                            # start the website
```

Then open **http://localhost:5173** in your browser. Press `Ctrl + C` in PowerShell to stop it.

| Command | What it does |
|---|---|
| `npm install` | Installs dependencies (only needed once, or after deleting `node_modules`) |
| `npm run dev` | Starts the website locally with live reload |
| `npm run build` | Checks for errors and creates the final website in `dist/` (ready to host) |
| `npm run preview` | Previews the built `dist/` version at http://localhost:4173 |
| `npm run images` | Makes the small, fast photo versions (runs by itself before `dev` and `build`) |

---

## 2. Adding your logo and product photos

Just **copy your photo into the right folder with the right name**. No code changes needed:
the site detects photos automatically (while `npm run dev` is running, the page refreshes by itself).
Until a photo is added, an elegant "Photo coming soon" placeholder is shown (in dev mode it also
displays the exact path it expects).

All photos below are already in place. To replace one, overwrite the file with the same name.
Extra photos named `product-2.jpg`, `product-3.jpg`… (next to `product.jpg`) show a small gallery on
the card, in that order, once they are listed in `src/data/products.ts`.

| What | File(s) | Price |
|---|---|---|
| Official logo | `public/images/logo/logo.png` | |
| Homepage main photo | set in `src/config/site.ts` → `heroImage` (currently the burgundy bag) | |
| Our Favourite Piece | `public/images/favorites/favorite-piece.jpg` | |
| Clutch – Burgundy | `public/images/products/clutch/burgundy/product.jpg` | 48.500 DT / 50.500 DT with strap |
| Clutch – Gold | `clutch/gold/product.jpg` + `product-2.jpg` | 48.500 / 50.500 DT |
| Clutch – Green | `clutch/green/product.jpg` + `product-2.jpg` | 48.500 / 50.500 DT |
| Clutch – Black | `clutch/black/product.jpg` | 48.500 / 50.500 DT |
| Clutch – Pink | `clutch/pink/product.jpg` | 48.500 / 50.500 DT |
| Clutch – Brown | `clutch/brown/product.jpg` | 48.500 / 50.500 DT |
| Fringe bag – Brick red (shown first) | `fringe-bag/brick-red/product.jpg` | 37.900 DT |
| Fringe bag – Sky blue | `fringe-bag/sky-blue/product.jpg` | 37.900 DT |
| Fringe bag – Black | `fringe-bag/black/product.jpg` | 37.900 DT |
| Lemon yellow bag | `lemon-yellow-bag/product.jpg` + `product-2.jpg` | 35.500 DT |
| Brown bag | `brown-bag/product.jpg` | 32.900 DT |
| Brown mini bag – Square (shown first) | `brown-mini-bag/product.jpg` + `product-2.jpg` | 50.500 DT |
| Brown mini bag – Oval | `brown-mini-bag/oval/product.jpg` + `product-2.jpg` | 50.500 DT |
| Green bag | `green-bag/product.jpg` + `product-2.jpg` + `product-3.jpg` + `product-4.jpg` (collage, shown whole) | 68.500 DT |
| Royal blue bag | `blue-bag/product.jpg` | 29.900 DT |
| White bag | `white-bag/product.jpg` + `product-2.jpg` | 53.300 DT |
| Burgundy bag | `burgundy-bag/product.jpg` | 42.700 DT |
| Flower belt (Accessories) | `flower-belt/product.jpg` | 15.700 DT |
| Crochet wrist cuffs (Accessories) | `wrist-cuffs/product.jpg` + `product-2.jpg` | 23.500 DT |
| Crochet keychain (Accessories) – Cherry, Strawberry, Watermelon, Heart, Flower | `keychain/<design>/product.jpg` (watermelon also has `product-2.jpg`, the whole collage) | 7.000 DT |
| Baby set – Red (Baby) | `baby-set/product.jpg` | 31.800 DT |
| Baby set – White (Baby) | `baby-set/white/product.jpg` | 31.800 DT |

Paths without a folder prefix are inside `public/images/products/`.

To use a dedicated homepage photo instead, put it at `public/images/hero/hero.jpg` and set
`heroImage: '/images/hero/hero.jpg'` in `src/config/site.ts`.

If a product is cropped awkwardly, add e.g. `imagePosition: 'center 35%'` to that product in
`src/data/products.ts` (lower % shows more of the top of the photo). For a collage or a photo that
must never be cropped, write it as `{ src: '…/product-4.jpg', fit: 'contain' }` in the product's `images`
(like the green bag's 4th photo): the whole photo is shown on the soft pink background.
`imageFit: 'contain'` on the product applies it to all its photos.

**Good to know**
- `.jpg`, `.jpeg`, `.png` and `.webp` all work — only the name before the dot must match
  (e.g. `hero.png` works for `hero.jpg`).
- Use lowercase names with no spaces.
- Photos are displayed in a **4:5 portrait frame** and cropped from the center (`object-fit: cover`),
  so keep the product in the middle of the picture. Ideal size: ~1200 × 1500 px or larger.
- **No need to shrink photos yourself.** `npm run dev` and `npm run build` automatically make small
  WebP versions (480, 800 and 1200 px wide) in `public/generated/`, and each phone downloads only the
  size it needs. Your original files are never changed. When you replace a photo, its old versions
  are deleted and new names are used, so visitors never see the old photo. `public/generated/` is
  not saved in git: it is recreated on every build (also on Vercel).
- While a visitor looks at a product, the photos of its other colors, options and gallery are loaded
  in advance, so switching is instant (not when the phone's data saver is on).
- The logo is shown as-is (never stretched). A transparent PNG looks best. It is also used as the
  browser tab icon once added. Until then, the brand name is shown as text.
- Each image folder contains a `PLACE-IMAGES-HERE.txt` reminder.

Example (PowerShell) — copy a photo from your Downloads folder:

```powershell
Copy-Item "$HOME\Downloads\gold clutch.jpg" "public\images\products\clutch\gold\product.jpg"
```

---

## 3. Configure WhatsApp and Instagram

Already configured in **`src/config/site.ts`**:

```ts
whatsappNumber: '21654268943',            // 216 + 8-digit number, digits only → wa.me/21654268943
phoneDisplay: '+216 54 268 943',          // how the number is shown on the site
instagramUsername: 'yarncorner_bynesslem' // → instagram.com/yarncorner_bynesslem/
```

How ordering works:
- **WhatsApp configured** → "Order Now" opens WhatsApp with a pre-written message in the visitor's
  language (product, color, strap option, price). A floating WhatsApp button also appears.
- **Only Instagram configured** → "Order Now" opens an Instagram chat and copies the order message,
  ready to paste.
- **Nothing configured** → customers see a friendly "ordering coming soon" message (no broken links).

The Instagram icon in the menu, the footer icons and the contact cards appear automatically once configured.
The announcement banner can be hidden with `showAnnouncement: false`; its text is in `src/i18n/`.

### Link preview (WhatsApp, Instagram, Facebook)

When the site link is shared, apps show `public/images/share.jpg` (1200 x 630: logo + burgundy bag).
The site address is set once in `src/config/site.ts`:

```ts
siteUrl: 'https://yarncorner-bynesslem.vercel.app', // no "/" at the end
```

`npm run build` writes it into `og:url`, `og:image`, `twitter:image` and the canonical link of
`index.html` (the `%SITE_URL%` placeholders). If the site moves to another address, change only this
line. Apps keep old previews in cache for a while; Facebook's Sharing Debugger can refresh it.

---

## 4. Editing products, prices and descriptions

Everything is in **`src/data/products.ts`**: names, prices (DT), descriptions, colors and photo paths.
Every text is written in the three languages: `{ fr: '…', en: '…', ar: '…' }`.

- Each product has a `category` id: `'clutches'`, `'bags'`, `'accessories'` or `'baby'`. The ids
  never change; the labels shown on the site are translated in `src/i18n/`.
- Write prices as numbers, e.g. `price: 37.9`. The site always shows 3 decimals: **37.900 DT**.
- To show "Price on request", leave out the `price` line. When you know
  its price, add e.g. `price: 40,`.
- A product with several `colors`, each with its own `images`, shows a color selector, and the photo
  follows the chosen color (like the clutch and the fringe bag).
- The clutch's strap option is defined there too (48.500 DT without strap / 50.500 DT with strap); the price
  on the card and in the order message updates automatically.
- An option choice can have its own `images` (like the mini bag's square and oval shapes): picking it
  changes the photos. A color can have its own `price` and `description` (the white baby set has its own description).

---

## 5. Languages (French, English, Arabic)

French is the default. Visitors switch with the **FR / EN / ع** buttons in the menu, and their choice
is remembered. Arabic switches the whole page to right-to-left.

- Website texts: `src/i18n/fr.ts`, `src/i18n/en.ts`, `src/i18n/ar.ts`. The three files must have the
  same keys: if a translation is missing, `npm run build` shows an error.
- Product texts: in `src/data/products.ts` (see above).
- The brand name always stays in Latin letters.

---

## 6. Project structure

```
yarn-corner-website/
├── public/
│   ├── favicon.svg              # temporary tab icon (replaced by your logo automatically)
│   ├── images/                  # ← YOUR PHOTOS GO HERE (see section 2)
│   └── generated/               # small WebP versions, made automatically (do not edit)
├── scripts/optimize-images.mjs  # makes the small photo versions
├── vercel.json                  # long browser cache for photos and site files
├── src/
│   ├── config/site.ts           # ← WhatsApp, Instagram, logo/hero paths
│   ├── data/products.ts         # ← products, prices, colors, descriptions (fr/en/ar)
│   ├── i18n/                    # ← website texts: fr.ts, en.ts, ar.ts + language switching
│   ├── components/
│   │   ├── layout/              # AnnouncementBar, Navbar, LanguageSwitcher, Footer, FloatingWhatsApp, Logo
│   │   ├── sections/            # Hero, FavoritePiece, Collection (with filters), About, Contact
│   │   ├── product/             # ProductCard, ProductGallery, ColorSelector, OptionSelector
│   │   └── ui/                  # SmartImage (photo/placeholder), SectionHeading, brand icons
│   ├── hooks/                   # ordering, notifications, active menu section
│   ├── utils/                   # order message + links, image detection
│   ├── types/product.ts         # product data types
│   ├── styles/index.css         # brand colors, fonts, buttons
│   ├── pages/HomePage.tsx
│   ├── App.tsx
│   └── main.tsx
├── index.html                   # page title, SEO description, fonts
└── vite.config.ts               # build config (+ automatic photo detection)
```

**Brand colors** (in `src/styles/index.css`): blush `#F8DDE7`, baby pink `#F5C6D6`,
pastel pink `#FCEBF1`, cream `#FFF9F5`, burgundy `#762F46`, soft rose `#E9A9BE`, white.
**Fonts:** Cormorant Garamond (headings) and Jost (text); in Arabic, Amiri (headings) and Tajawal
(text). All from Google Fonts.
