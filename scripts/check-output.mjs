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
if (errors.length) { console.error('❌ Vérifications post-build échouées:\n' + errors.slice(0, 30).join('\n')); process.exit(1); }
console.log(`✅ ${htmlFiles.length} pages HTML vérifiées (lang, title, description, skip-link) + sitemap + robots.`);
