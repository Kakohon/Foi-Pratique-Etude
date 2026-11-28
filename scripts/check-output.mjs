// Vérifications techniques post-build : lang, title, meta description, lien d'évitement, sitemap.
import fs from 'fs';
import path from 'path';
const dist = 'dist';
let htmlFiles = [];
function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.html')) htmlFiles.push(p); } }
walk(dist);
let errors = [];
for (const f of htmlFiles) {
  const html = fs.readFileSync(f, 'utf8');
  if (!/<html[^>]+lang=/.test(html)) errors.push(`${f}: attribut lang manquant`);
  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${f}: title manquant`);
  if (!/name="description"/.test(html)) errors.push(`${f}: meta description manquante`);
  if (!/class="skip-link"/.test(html)) errors.push(`${f}: lien d'évitement manquant`);
}
if (!fs.existsSync(path.join(dist, 'sitemap-index.xml'))) errors.push('sitemap-index.xml absent');
if (!fs.existsSync(path.join(dist, 'robots.txt'))) errors.push('robots.txt absent');

// --- Contrôles de liens et de préfixe (régression GitHub Pages) ---
const base = process.env.BASE_PATH || '';
const prefixes = new Set();
if (base && base !== '/') prefixes.add(base.replace(/\/$/, ''));
prefixes.add('/Foi-Pratique-Etude'); // base réelle du déploiement Pages

// URL internes existantes (dossier index.html) pour détecter les liens morts.
const known = new Set();
for (const f of htmlFiles) {
  const rel = '/' + path.relative(dist, f).split(path.sep).join('/');
  known.add(rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel);
}
const stripBase = (href) => {
  for (const p of prefixes) if (href === p || href.startsWith(p + '/')) return href.slice(p.length) || '/';
  return href;
};
let brokenLinks = 0;
let doubled = 0;
for (const f of htmlFiles) {
  const html = fs.readFileSync(f, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)"/g)) {
    const raw = m[1];
    // Préfixe doublé (le bug historique du déploiement sous sous-chemin).
    for (const p of prefixes) {
      if (raw.startsWith(p + p + '/') || raw.startsWith(p + p + '"')) {
        doubled++;
        if (doubled <= 5) errors.push(`${f}: préfixe doublé dans ${raw}`);
      }
    }
    if (/\.(xml|json|svg|jpg|jpeg|png|webp|css|js|txt|pdf|ico)$/.test(raw)) {
      if (!fs.existsSync(path.join(dist, stripBase(raw)))) errors.push(`${f}: fichier introuvable ${raw}`);
      continue;
    }
    const target = stripBase(raw.split('?')[0]);
    const norm = target.endsWith('/') ? target : target + '/';
    if (!known.has(norm)) {
      brokenLinks++;
      if (brokenLinks <= 15) errors.push(`${f}: lien interne cassé ${raw}`);
    }
  }
}

// Garde-fou : aucune donnée communautaire ne doit être ajoutée au build statique.
// Ce contrôle n'est pas une détection générale de toutes les données personnelles.
for (const name of ['activites', 'villes', 'groupes', 'temoignages']) {
  const file = `src/data/${name}.json`;
  const entries = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!Array.isArray(entries) || entries.length) errors.push(`${file}: doit rester un tableau vide : données communautaires privées interdites`);
}
const forbiddenFixtures = ['FICTIF-UN', 'FICTIF-DEUX', 'VILLE-FICTIVE', 'fiction-one@example.invalid', 'fiction-two@example.invalid'];
function scanDist(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) scanDist(file);
    else if (/\.(html|json|xml|txt|js)$/.test(file)) {
      const content = fs.readFileSync(file, 'utf8');
      for (const marker of forbiddenFixtures) if (content.includes(marker)) errors.push(`${file}: marqueur privé de test ${marker}`);
    }
  }
}
scanDist(dist);

if (errors.length) { console.error('❌ Vérifications post-build échouées:\n' + errors.slice(0, 30).join('\n')); process.exit(1); }
console.log(`✅ ${htmlFiles.length} pages HTML vérifiées (lang, title, description, skip-link, liens internes, préfixe) + sitemap + robots.`);
