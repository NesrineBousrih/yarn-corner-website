/**
 * Creates small WebP versions of the photos, for fast loading on phones.
 * Runs automatically before `npm run dev` and `npm run build` (see package.json).
 *
 *   public/images/products/**   → widths 480, 800, 1200 (never wider than the original)
 *   public/images/favorites/**  → widths 480, 800, 1200
 *   public/images/logo/logo.png → widths 160, 320, 480 (+ a small PNG used as the tab icon)
 *
 * - The originals are only read, never changed. They stay the fallback on the site.
 * - Output goes to public/generated/ (not committed). Every file name contains a hash of its
 *   content, e.g. product-800.3fa9c1d2e4.webp, so a replaced photo always gets new names and
 *   an old version can never be shown (those files are cached for one year, see vercel.json).
 * - Unchanged photos are skipped; files of replaced or removed photos are deleted.
 * - The list of versions is written to node_modules/.cache/optimized-images.json and read by
 *   the image plugin in vite.config.ts.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const OUT_DIR = path.join(PUBLIC, 'generated');
const MANIFEST = path.join(ROOT, 'node_modules', '.cache', 'optimized-images.json');
const IMAGE_EXT = /\.(jpe?g|png|webp|avif)$/i;

/** Bump when the settings below change, so every photo is made again. */
const VERSION = 1;
const PHOTO = { widths: [480, 800, 1200], quality: 78 };
const LOGO = { widths: [160, 320, 480], quality: 90, icon: 192 };

const SOURCES = [
  { dir: 'images/products', ...PHOTO },
  { dir: 'images/favorites', ...PHOTO },
  { file: 'images/logo/logo.png', ...LOGO },
];

const toSitePath = (abs) => '/' + path.relative(PUBLIC, abs).split(path.sep).join('/');
const shortHash = (data) => crypto.createHash('sha256').update(data).digest('hex').slice(0, 10);

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : IMAGE_EXT.test(e.name) ? [full] : [];
  });
}

function readManifest() {
  try {
    const m = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
    return m.version === VERSION ? m : { version: VERSION, images: {} };
  } catch {
    return { version: VERSION, images: {} };
  }
}

/** Writes `buffer` as <name>-<width>.<hash>.<ext> next to the photo's mirror folder; returns its site path. */
function writeOutput(sitePath, width, ext, buffer) {
  const rel = sitePath.replace(/^\/images\//, '').replace(/\.[^.]+$/, '');
  const file = path.join(OUT_DIR, `${rel}-${width}.${shortHash(buffer)}.${ext}`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (!fs.existsSync(file)) fs.writeFileSync(file, buffer);
  return toSitePath(file);
}

async function optimize(file, settings) {
  const input = fs.readFileSync(file);
  const stat = fs.statSync(file);
  const sitePath = toSitePath(file);
  // .rotate() applies the EXIF rotation; sharp converts embedded color profiles to sRGB.
  const base = () => sharp(input, { failOn: 'none' }).rotate();
  const meta = await base().metadata();
  const swap = (meta.orientation ?? 1) >= 5; // 90° rotations swap width and height
  const width = swap ? meta.height : meta.width;
  const height = swap ? meta.width : meta.height;

  // Never wider than the original; a photo narrower than the largest size also gets one at its own width.
  const widths = settings.widths.filter((w) => w < width);
  if (width <= settings.widths.at(-1) && !widths.includes(width)) widths.push(width);

  const variants = [];
  for (const w of widths) {
    const buffer = await base()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: settings.quality, effort: 5, smartSubsample: true })
      .toBuffer();
    // Never heavier than the original file: then the original is used for the larger sizes.
    if (buffer.length >= stat.size) break;
    variants.push({ w, src: writeOutput(sitePath, w, 'webp', buffer) });
  }
  if (variants.length === 0 || (variants.at(-1).w < widths.at(-1))) variants.push({ w: width, src: sitePath });

  const entry = { hash: '', size: stat.size, mtimeMs: stat.mtimeMs, width, height, variants };
  if (settings.icon) {
    const icon = await base().resize({ width: settings.icon }).png({ compressionLevel: 9, palette: true, quality: 95 }).toBuffer();
    entry.icon = writeOutput(sitePath, settings.icon, 'png', icon);
  }
  return entry;
}

async function main() {
  const started = Date.now();
  const previous = readManifest();
  const next = { version: VERSION, images: {} };
  let made = 0;
  let skipped = 0;

  const jobs = SOURCES.flatMap((s) =>
    (s.dir ? walk(path.join(PUBLIC, s.dir)) : [path.join(PUBLIC, s.file)].filter((f) => fs.existsSync(f))).map((file) => ({ file, s })),
  );

  for (const { file, s } of jobs) {
    const sitePath = toSitePath(file);
    const hash = shortHash(Buffer.concat([fs.readFileSync(file), Buffer.from(JSON.stringify(s))]));
    const old = previous.images[sitePath];
    const outputs = old ? [...old.variants.map((v) => v.src), old.icon].filter((p) => p && p !== sitePath) : [];
    if (old && old.hash === hash && outputs.every((p) => fs.existsSync(path.join(PUBLIC, p)))) {
      const stat = fs.statSync(file);
      next.images[sitePath] = { ...old, size: stat.size, mtimeMs: stat.mtimeMs };
      skipped++;
      continue;
    }
    next.images[sitePath] = { ...(await optimize(file, s)), hash };
    made++;
  }

  // Delete every generated file that no current photo uses (replaced or removed photos).
  const keep = new Set(Object.values(next.images).flatMap((e) => [...e.variants.map((v) => v.src), e.icon].filter(Boolean)));
  let removed = 0;
  for (const f of fs.existsSync(OUT_DIR) ? listAll(OUT_DIR) : []) {
    if (fs.existsSync(f) && !keep.has(toSitePath(f))) {
      fs.rmSync(f);
      removed++;
    }
  }
  removeEmptyDirs(OUT_DIR);

  fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
  fs.writeFileSync(MANIFEST, JSON.stringify(next, null, 2));
  const secs = ((Date.now() - started) / 1000).toFixed(1);
  console.log(`[images] ${made} optimized, ${skipped} unchanged, ${removed} old files removed (${secs}s)`);
}

function listAll(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? listAll(full) : [full];
  });
}

function removeEmptyDirs(dir) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) if (e.isDirectory()) removeEmptyDirs(path.join(dir, e.name));
  if (dir !== OUT_DIR && fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
}

main().catch((err) => {
  console.error('[images] failed:', err);
  process.exit(1);
});
