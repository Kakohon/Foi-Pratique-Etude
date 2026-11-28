import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// L'URL canonique et la base peuvent être surchargées par variables d'environnement
// (GitHub Pages : SITE_URL=https://kakohon.github.io BASE_PATH=/Foi-Pratique-Etude).
const site = process.env.SITE_URL || 'https://kakohon.github.io';
const base = process.env.BASE_PATH || '/';

// Plugin remark : préfixe les liens et images Markdown absolus (/...) avec la base
// de déploiement. Astro ne réécrit pas les liens Markdown ; sans ce plugin, ils
// cassent sous un sous-chemin (GitHub Pages projet). Les liens déjà préfixés
// (par withBase dans les composants) ne sont pas touchés.
function remarkBase() {
  const prefix = base.replace(/\/$/, '');
  if (!prefix) return () => {};
  const rewrite = (url) => {
    if (typeof url !== 'string') return url;
    if (!url.startsWith('/') || url.startsWith('//')) return url;
    if (url === prefix || url.startsWith(prefix + '/')) return url;
    return prefix + url;
  };
  const walk = (node) => {
    if (!node || typeof node !== 'object') return;
    if (typeof node.url === 'string') node.url = rewrite(node.url);
    for (const key of Object.keys(node)) {
      const child = node[key];
      if (Array.isArray(child)) child.forEach(walk);
      else if (child && typeof child === 'object') walk(child);
    }
  };
  return (tree) => walk(tree);
}

// Pages utilitaires et coquille anglaise : exclues du sitemap (noindex côté page).
const sitemapExclude = [
  '/en/',
  '/favoris/',
  '/recherche/',
  '/newsletter/',
  // Anciennes URL fusionnées (redirections).
  '/foi/dix-etats-de-vie/',
  '/foi/sutra-du-lotus-presentation/',
  '/pratique/priere-matin-soir/',
];

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        // pathname inclut la base : comparer par suffixe.
        return !sitemapExclude.some((p) => path === p || path.endsWith(p) || path.endsWith(p.replace(/\/$/, '')));
      },
    }),
  ],
  server: { host: '0.0.0.0', allowedHosts: true },
  build: { format: 'directory' },
  markdown: {
    shikiConfig: { theme: 'github-light' },
    remarkPlugins: [remarkBase],
  },
});
