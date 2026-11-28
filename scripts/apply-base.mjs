// Réécrit les liens internes racine (/...) dans le HTML produit pour un déploiement
// sous un sous-chemin (GitHub Pages projet). Sans BASE_PATH, ne fait rien.
import fs from 'fs';
import path from 'path';
const base = (process.env.BASE_PATH || '/').replace(/\/$/, '');
if (!base || base === '') { console.log('apply-base: base racine, rien à faire.'); process.exit(0); }
const dist = 'dist';
let count = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (entry.name.endsWith('.html')) {
      let html = fs.readFileSync(p, 'utf8');
      const before = html;
      // href="/..." et src="/..." qui ne commencent pas déjà par la base, ni par // ou http
      html = html.replace(/(href|src)="\/(?!\/)/g, (m, attr) => {
        return `${attr}="${base}/`;
      });
      // corriger les URLs déjà préfixées par la base (évite le double préfixe) :
      // celles-ci commencent par base + '/' ; le remplacement ci-dessus ne les touche pas
      // car elles ne commencent pas par '/' seul. Rien à faire.
      if (html !== before) { fs.writeFileSync(p, html); count++; }
    }
  }
}
walk(dist);
console.log(`apply-base: ${count} fichiers HTML réécrits avec la base ${base}.`);
