import type { APIRoute } from 'astro';
import { withBase } from '../lib/utils';
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://kakohon.github.io');
  const sitemap = new URL(withBase('/sitemap-index.xml'), base).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, { headers: { 'Content-Type': 'text/plain' } });
};
