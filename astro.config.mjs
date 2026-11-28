import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// L'URL canonique et la base peuvent être surchargées par variables d'environnement
// (GitHub Pages : SITE_URL=https://kakohon.github.io BASE_PATH=/Foi-Pratique-Etude).
const site = process.env.SITE_URL || 'https://kakohon.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  server: { host: '0.0.0.0', allowedHosts: true },
  build: { format: 'directory' },
  markdown: {
    shikiConfig: { theme: 'github-light' }
  }
});
