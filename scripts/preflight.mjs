// Diagnostic de démarrage, sans dépendance externe.
// Objectif : si le build échoue sur une plateforme (Vercel, Netlify, CI), avoir en
// une sortie lisible l'environnement réel, la cohérence de l'URL canonique et la
// validité des données — au lieu d'un « Build Failed » opaque.
import fs from 'fs';
import path from 'path';

const log = (label, value) => console.log(`${label.padEnd(34)} ${value}`);
let problems = 0;
const fail = (msg) => { problems++; console.error(`  ✗ ${msg}`); };

console.log('--- Environnement ---');
log('Node', process.version);
log('npm', process.env.npm_config_user_agent?.split(' ')[0]?.replace('npm/', '') ?? 'inconnu');
log('Plateforme', process.env.VERCEL ? `Vercel (${process.env.VERCEL_ENV ?? 'env inconnu'})` : process.env.NETLIFY ? 'Netlify' : process.env.GITHUB_ACTIONS ? 'GitHub Actions' : 'local');
log('Répertoire', process.cwd());

console.log('\n--- Variables de build ---');
const vars = ['SITE_URL', 'BASE_PATH', 'VERCEL_ENV', 'VERCEL_URL', 'VERCEL_PROJECT_PRODUCTION_URL'];
for (const v of vars) log(v, process.env[v] ?? '(non défini)');

console.log('\n--- Cohérence de l’URL canonique ---');
const rawSite = process.env.SITE_URL?.trim();
const vercelSite = process.env.VERCEL_URL?.trim();
const candidate = rawSite || vercelSite;
if (candidate) {
  const normalized = /^https?:\/\//i.test(candidate) ? candidate : `https://${candidate}`;
  try {
    const url = new URL(normalized);
    log('URL résolue', `${url.protocol}//${url.host}`);
    if (!/^https?:\/\//i.test(candidate)) console.log('  ! SITE_URL sans protocole : corrigé automatiquement (https:// ajouté).');
  } catch {
    fail(`URL inutilisable : « ${candidate} »`);
  }
} else {
  log('URL résolue', 'https://kakohon.github.io (valeur par défaut)');
  console.log('  ! Aucune URL de site fournie : le canonical pointera vers GitHub Pages.');
}

const base = process.env.BASE_PATH || '/';
if (base !== '/' && !base.startsWith('/')) fail(`BASE_PATH doit commencer par « / » (reçu « ${base} »)`);
else log('BASE_PATH', base);

console.log('\n--- Données ---');
for (const f of fs.readdirSync('src/data').filter((f) => f.endsWith('.json'))) {
  const full = path.join('src/data', f);
  try {
    const parsed = JSON.parse(fs.readFileSync(full, 'utf8'));
    const size = Array.isArray(parsed) ? `${parsed.length} entrées` : 'objet';
    log(f, size);
  } catch (e) {
    fail(`${full} : JSON invalide (${e.message})`);
  }
}

console.log('\n--- Dépendances ---');
log('astro installé', fs.existsSync('node_modules/astro') ? 'oui' : 'NON — lancer npm ci');
log('package-lock', fs.existsSync('package-lock.json') ? 'présent' : 'ABSENT');

if (problems) {
  console.error(`\n❌ Pré-vol : ${problems} problème(s) à corriger avant le build.`);
  process.exit(1);
}
console.log('\n✅ Pré-vol : configuration cohérente, le build peut démarrer.');
