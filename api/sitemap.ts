const DEFAULT_ORIGIN =
  'https://ais-pre-pojh4ak5fin6gw4ys6ekat-924505390653.asia-southeast1.run.app';

const SITEMAP_PATHS = [
  '/',
  '/menu',
  '/offers-and-combos',
  '/about-us',
  '/contact-us',
  '/blog',
];

const HOST_PATTERN = /^[a-zA-Z0-9.-]+(?::\d{1,5})?$/;

interface VercelLikeRequest {
  headers?: Record<string, string | string[] | undefined>;
}

interface VercelLikeResponse {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (body: string) => void;
}

function getHeaderValue(
  headers: Record<string, string | string[] | undefined> | undefined,
  name: string
): string | undefined {
  if (!headers) return undefined;
  const raw = headers[name] ?? headers[name.toLowerCase()];
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value ? value.split(',')[0].trim() : undefined;
}

function normalizeOrigin(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      return null;
    }
  }
  if (HOST_PATTERN.test(trimmed)) {
    const isLocal =
      trimmed.startsWith('localhost') || trimmed.startsWith('127.0.0.1');
    return `${isLocal ? 'http' : 'https'}://${trimmed}`;
  }
  return null;
}

function resolveOrigin(req: VercelLikeRequest): string {
  const forwardedHost = getHeaderValue(req.headers, 'x-forwarded-host');
  const host = getHeaderValue(req.headers, 'host');
  const forwardedProto = getHeaderValue(req.headers, 'x-forwarded-proto');

  const candidateHost = forwardedHost || host;
  if (candidateHost && HOST_PATTERN.test(candidateHost)) {
    const proto =
      forwardedProto === 'http' || forwardedProto === 'https'
        ? forwardedProto
        : candidateHost.startsWith('localhost') ||
            candidateHost.startsWith('127.0.0.1')
          ? 'http'
          : 'https';
    return `${proto}://${candidateHost}`;
  }

  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } })
    .process?.env;
  return (
    normalizeOrigin(env?.SITE_URL) ||
    normalizeOrigin(env?.VITE_SITE_URL) ||
    normalizeOrigin(env?.VERCEL_PROJECT_PRODUCTION_URL) ||
    normalizeOrigin(env?.VERCEL_URL) ||
    DEFAULT_ORIGIN
  );
}

export default function handler(req: VercelLikeRequest, res: VercelLikeResponse): void {
  const origin = resolveOrigin(req);
  const lastmod = '2026-12-21';

  const urls = SITEMAP_PATHS.map(
    (routePath) => `  <url>
    <loc>${origin}${routePath}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600');
  res.end(xml);
}
