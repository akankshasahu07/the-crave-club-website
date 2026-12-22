import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {generatePrerenderedSeoFiles} from './vite-seo-prerender';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const rawOrigin =
            process.env.SITE_URL ||
            process.env.VITE_SITE_URL ||
            (process.env.VERCEL_PROJECT_PRODUCTION_URL
              ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
              : '') ||
            (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '');
          const siteOrigin = rawOrigin.trim().replace(/\/+$/, '');
          const defaultOrigin =
            'https://ais-pre-pojh4ak5fin6gw4ys6ekat-924505390653.asia-southeast1.run.app';
          if (siteOrigin && /^https?:\/\//i.test(siteOrigin) && siteOrigin !== defaultOrigin) {
            for (const fileName of ['sitemap.xml', 'robots.txt', 'index.html']) {
              const filePath = path.join(distDir, fileName);
              if (fs.existsSync(filePath)) {
                const content = fs.readFileSync(filePath, 'utf-8');
                if (content.includes(defaultOrigin)) {
                  fs.writeFileSync(
                    filePath,
                    content.replaceAll(defaultOrigin, siteOrigin),
                    'utf-8'
                  );
                }
              }
            }
          }

          const effectiveOrigin =
            siteOrigin && /^https?:\/\//i.test(siteOrigin)
              ? siteOrigin
              : defaultOrigin;
          generatePrerenderedSeoFiles(distDir, effectiveOrigin);
        },
      },
      // Enforces real HTTP 301 redirects for legacy paths and HTTP 404 for
      // non-existent routes in dev/preview servers instead of soft-404 200s.
      {
        name: 'strict-spa-status-codes',
        configureServer(server) {
          const validRoutes = new Set([
            '/',
            '/menu',
            '/offers-and-combos',
            '/about-us',
            '/contact-us',
            '/blog',
          ]);
          const legacyRedirects: Record<string, string> = {
            '/home': '/',
            '/offers': '/offers-and-combos',
            '/about': '/about-us',
            '/contact': '/contact-us',
          };
          server.middlewares.use((req, res, next) => {
            const rawUrl = (req.url || '/').split('?')[0];
            if (
              req.method !== 'GET' ||
              rawUrl.startsWith('/@') ||
              rawUrl.startsWith('/node_modules') ||
              rawUrl.startsWith('/src/') ||
              rawUrl.startsWith('/assets/') ||
              path.extname(rawUrl) !== ''
            ) {
              return next();
            }
            const normalized = rawUrl.toLowerCase().replace(/\/+$/, '') || '/';
            if (legacyRedirects[normalized]) {
              res.statusCode = 301;
              res.setHeader('Location', legacyRedirects[normalized]);
              return res.end();
            }
            if (validRoutes.has(normalized)) {
              return next();
            }
            const notFoundPath = path.resolve(__dirname, 'public/404.html');
            if (fs.existsSync(notFoundPath)) {
              res.statusCode = 404;
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              return res.end(fs.readFileSync(notFoundPath, 'utf-8'));
            }
            res.statusCode = 404;
            return res.end('404 Not Found');
          });
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
