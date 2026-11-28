import type { APIRoute } from 'astro';
import encouragements from '../data/encouragements.json';
import { withBase } from '../lib/utils';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://kakohon.github.io');
  const siteUrl = new URL(withBase('/'), base).href.replace(/\/$/, '');
  const items = encouragements.map((e) => {
    const link = new URL(withBase(`/encouragements/${e.id}/`), base).href;
    const title = `Encouragement ${e.id} — ${e.type === 'citation' ? 'citation sourcée' : 'réflexion éditoriale'}`;
    const desc = `${e.citation} — ${e.explication}`;
    return `    <item>
      <title>${escapeXml(title)}</title>
      <link>${escapeXml(link)}</link>
      <guid>${escapeXml(link)}</guid>
      <description>${escapeXml(desc)}</description>
    </item>`;
  }).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Encouragements — Foi, Pratique et Étude</title>
    <link>${escapeXml(siteUrl)}</link>
    <atom:link href="${escapeXml(new URL(withBase('/rss.xml'), base).href)}" rel="self" type="application/rss+xml" />
    <description>30 encouragements : citations sourcées et réflexions éditoriales, avec explication, question et action.</description>
    <language>fr</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};

function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
