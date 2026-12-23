import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { execFile, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { siteConfig } from './src/config/site';

const IMAGE_DIR = path.resolve(__dirname, 'public/images');
const IMAGE_EXT = /\.(jpe?g|png|webp|avif|gif|svg)$/i;

/** Recursively lists every image inside public/images as a site path, e.g. "/images/logo/logo.png". */
function listImages(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listImages(full);
    if (!IMAGE_EXT.test(entry.name)) return [];
    return ['/images/' + path.relative(IMAGE_DIR, full).split(path.sep).join('/')];
  });
}

/** Written by scripts/optimize-images.mjs (small WebP versions in public/generated). */
const OPTIMIZED_MANIFEST = path.resolve(__dirname, 'node_modules/.cache/optimized-images.json');

interface OptimizedEntry {
  size: number;
  mtimeMs: number;
  variants: { w: number; src: string }[];
  icon?: string;
}

/**
 * The small versions of each photo, only for photos that have not changed since they were made
 * (same size and date). A replaced photo is never shown in an old version: until the script runs
 * again, the site simply uses the original file.
 */
function readOptimized(): Record<string, OptimizedEntry> {
  let images: Record<string, OptimizedEntry> = {};
  try {
    images = JSON.parse(fs.readFileSync(OPTIMIZED_MANIFEST, 'utf8')).images ?? {};
  } catch {
    return {};
  }
  const fresh: Record<string, OptimizedEntry> = {};
  for (const [sitePath, entry] of Object.entries(images)) {
    try {
      const stat = fs.statSync(path.join(__dirname, 'public', sitePath));
      const outputs = [...entry.variants.map((v) => v.src), entry.icon].filter((p): p is string => !!p && p !== sitePath);
      if (stat.size === entry.size && stat.mtimeMs === entry.mtimeMs && outputs.every((p) => fs.existsSync(path.join(__dirname, 'public', p)))) {
        fresh[sitePath] = entry;
      }
    } catch {
      // photo removed
    }
  }
  return fresh;
}

/**
 * Exposes `virtual:image-manifest`:
 * - default export: the list of photos that actually exist, so the site can show an elegant
 *   placeholder instead of a broken image, without any 404 requests;
 * - `srcsets`: for each photo, its small WebP versions ("…-480.<hash>.webp 480w, …").
 * In dev, adding, replacing or removing a photo recreates the small versions and reloads the page.
 */
function imageManifest(): Plugin {
  const virtualId = 'virtual:image-manifest';
  const resolvedId = '\0' + virtualId;
  const isInImageDir = (file: string) =>
    path.resolve(file).toLowerCase().startsWith(IMAGE_DIR.toLowerCase());

  return {
    name: 'yarn-corner-image-manifest',
    resolveId(id) {
      return id === virtualId ? resolvedId : undefined;
    },
    load(id) {
      if (id !== resolvedId) return;
      const srcsets = Object.fromEntries(
        Object.entries(readOptimized()).map(([p, e]) => [p, e.variants.map((v) => `${v.src} ${v.w}w`).join(', ')]),
      );
      return `export default ${JSON.stringify(listImages(IMAGE_DIR))};\nexport const srcsets = ${JSON.stringify(srcsets)};`;
    },
    buildStart() {
      // `npm run build` already made them (prebuild); this only helps if the build was started another way.
      const optimized = readOptimized();
      const missing = listImages(IMAGE_DIR).some(
        (p) => /^\/images\/(products|favorites)\/|^\/images\/logo\/logo\.png$/.test(p) && !optimized[p],
      );
      if (missing && this.meta.watchMode === false) {
        try {
          execFileSync(process.execPath, [path.resolve(__dirname, 'scripts/optimize-images.mjs')], { stdio: 'inherit' });
        } catch {
          this.warn('Could not create the small photo versions: the site will use the original photos.');
        }
      }
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        // Link preview: fill %SITE_URL% and %SHARE_IMAGE% in index.html from src/config/site.ts.
        const siteUrl = siteConfig.siteUrl.replace(/\/+$/, '');
        const out = html.replaceAll('%SITE_URL%', siteUrl).replaceAll('%SHARE_IMAGE%', siteConfig.shareImage);
        // Use the real logo as favicon once it has been added (its small PNG version when available);
        // otherwise a neutral fallback icon.
        const logo = listImages(IMAGE_DIR).find((p) => /^\/images\/logo\/logo\.(png|svg|webp|jpe?g)$/i.test(p));
        const icon = (logo && readOptimized()[logo]?.icon) || logo;
        return {
          html: out,
          tags: [{ tag: 'link', attrs: { rel: 'icon', href: icon ?? '/favicon.svg' }, injectTo: 'head' }],
        };
      },
    },
    configureServer(server) {
      server.watcher.add(IMAGE_DIR);
      let timer: ReturnType<typeof setTimeout> | undefined;
      let running = false;
      let again = false;
      const reload = () => {
        const mod = server.moduleGraph.getModuleById(resolvedId);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      // Recreate the small versions, then reload (the page uses the originals meanwhile).
      const optimize = () => {
        if (running) {
          again = true;
          return;
        }
        running = true;
        execFile(process.execPath, [path.resolve(__dirname, 'scripts/optimize-images.mjs')], (err, stdout, stderr) => {
          running = false;
          if (err) server.config.logger.error(stderr || String(err));
          else server.config.logger.info(stdout.trim(), { timestamp: true });
          reload();
          if (again) {
            again = false;
            optimize();
          }
        });
      };
      const refresh = (file: string) => {
        if (!isInImageDir(file)) return;
        reload();
        clearTimeout(timer);
        timer = setTimeout(optimize, 400);
      };
      server.watcher.on('add', refresh);
      server.watcher.on('change', refresh);
      server.watcher.on('unlink', refresh);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), imageManifest()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
