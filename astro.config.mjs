import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ---------------------------------------------------------------------------
// URL canonique et base de déploiement
// ---------------------------------------------------------------------------
// Résolution par ordre de priorité :
//   1. SITE_URL / BASE_PATH (variables d'environnement explicites)
//   2. Vercel (VERCEL_PROJECT_PRODUCTION_URL / VERCEL_URL) — détection automatique
//   3. Valeur par défaut GitHub Pages.
// Une variable mal saisie (sans https://, avec une barre finale, etc.) ne doit
// jamais faire échouer le build : on normalise, et à défaut on retombe sur la
// valeur par défaut avec un avertissement lisible.
const FALLBACK_SITE = 'https://kakohon.github.io';

function normalizeSite(raw) {
  if (!raw) return undefined;
  let value = String(raw).trim();
  if (!value) return undefined;
  if (!/^https?:\/\//i.test(value)) value = `https://${value}`;
  try {
    const url = new URL(value);
    return `${url.protocol}//${url.host}`;
  } catch {
    return undefined;
  }
}

function normalizeBase(raw) {
  if (!raw) return '/';
  let value = String(raw).trim();
  if (!value || value === '/') return '/';
  if (!value.startsWith('/')) value = `/${value}`;
  return value.replace(/\/+$/, '');
}

// Sur Vercel, l'URL de production est fournie par la plateforme.
const vercelSite =
  process.env.VERCEL_ENV === 'production'
    ? normalizeSite(process.env.VERCEL_PROJECT_PRODUCTION_URL)
    : normalizeSite(process.env.VERCEL_URL);

const rawSite = process.env.SITE_URL;
const site = normalizeSite(rawSite) ?? vercelSite ?? FALLBACK_SITE;
if (rawSite && !normalizeSite(rawSite)) {
  console.warn(`[astro.config] SITE_URL invalide (« ${rawSite} ») : valeur ignorée, utilisation de ${site}.`);
}

const base = normalizeBase(process.env.BASE_PATH);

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

// Pages utilitaires, coquille anglaise et anciennes URL fusionnées (redirections) :
// exclues du sitemap (noindex côté page).
const sitemapExclude = [
  '/en/',
  '/favoris/',
  '/recherche/',
  '/newsletter/',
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
