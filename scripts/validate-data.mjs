// Validation des données structurées et des contenus avant publication.
import fs from 'fs';
import path from 'path';
const read = (f) => JSON.parse(fs.readFileSync(`src/data/${f}`, 'utf8'));
let errors = [];
const enc = read('encouragements.json');
if (enc.length !== 365) errors.push(`encouragements: attendu 365, trouvé ${enc.length}`);
const jours = new Set(enc.map((e) => e.jour));
for (let i = 1; i <= 365; i++) if (!jours.has(i)) errors.push(`encouragement jour ${i}: manquant`);
if (new Set(enc.map((e) => e.titre.toLowerCase())).size !== enc.length) errors.push('encouragements: titres dupliqués (casse ignorée)');
const themes = new Set(enc.map((e) => e.theme));
if (themes.size !== 42) errors.push(`encouragements: 42 thèmes attendus, trouvé ${themes.size}`);
enc.forEach((e) => {
  if (!e.citation || !e.explication || !e.question || !e.action || !e.lien?.href) errors.push(`encouragement ${e.id}: champ manquant`);
  if (!e.source?.ouvrage || !e.source?.reference) errors.push(`encouragement ${e.id}: aucune source ; toute entrée doit porter une source bouddhique`);
  if (e.type === 'citation' && e.source?.exact === false) errors.push(`encouragement ${e.id}: citation marquée paraphrase`);
  if (e.type === 'reflexion' && !/inspirée|inspir/i.test(e.note ?? '')) errors.push(`encouragement ${e.id}: réflexion sans note d'inspiration`);
});
const gloss = read('glossaire.json');
if (gloss.length !== 50) errors.push(`glossaire: attendu 50, trouvé ${gloss.length}`);
const chrono = read('chronologie-nichiren.json');
if (chrono.length < 10) errors.push(`chronologie: au moins 10 étapes attendues`);
const presidents = read('presidents.json');
if (presidents.length !== 3) errors.push(`presidents: attendu 3`);
const livres = read('livres.json');
if (livres.length < 10) errors.push(`livres: au moins 10 attendus`);
const faq = read('faq.json');
if (faq.length < 10) errors.push(`faq: au moins 10 questions attendues`);
const plans = read('plans.json');
for (const k of ['7', '30', '90']) if (plans[k]?.length !== Number(k)) errors.push(`plans.${k}: attendu ${k} jours`);
const quiz = read('quiz.json');
quiz.forEach((q, i) => { if (q.reponse < 0 || q.reponse >= q.options.length) errors.push(`quiz ${i}: index de réponse invalide`); });

// --- Contrôles de contenu (audit : fiabilité et SEO) ---
const forbidden = ['à vérifier', 'à compléter', 'à valider', 'contact@foi-pratique-etude.example'];
function walkMd(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkMd(p);
    else if (e.name.endsWith('.md')) {
      const txt = fs.readFileSync(p, 'utf8');
      for (const f of forbidden) {
        if (txt.includes(f)) errors.push(`${p}: mention interdite « ${f} »`);
      }
      const titleM = txt.match(/^title:\s*["']?(.*?)["']?\s*$/m);
      if (titleM && (titleM[1].includes('«') || titleM[1].includes('»'))) {
        errors.push(`${p}: guillemets littéraux dans le titre`);
      }
      const descM = txt.match(/^description:\s*"(.*)"\s*$/m);
      if (descM) {
        const d = descM[1];
        if (d.length > 160) {
          errors.push(`${p}: description trop longue (${d.length} caractères, max 160)`);
        }
        if (d.length < 70) {
          errors.push(`${p}: description trop courte (${d.length} caractères, min 70)`);
        }
        // Une description tronquée se termine par un mot de liaison suivi d'un point.
        if (!/[.!?»]$/.test(d) || /\s(ni|et|ou|à|de|la|le|les|des|en|pour|qui|que|d|l|un|une|du|au|aux|sur|par|dans)\.$/i.test(d)) {
          errors.push(`${p}: description tronquée (phrase incomplète) : « ...${d.slice(-40)} »`);
        }
      }
      // review relu sans date/rôle = promesse non tenue
      if (/status:\s*relu/.test(txt) && !/by:/.test(txt)) {
        errors.push(`${p}: review « relu » sans champ by`);
      }
    }
  }
}
walkMd('src/content');
// Aucune adresse factice dans les composants
for (const f of ['src/components/ContactForm.astro', 'src/components/NewsletterForm.astro']) {
  const txt = fs.readFileSync(f, 'utf8');
  if (txt.includes('contact@foi-pratique-etude.example')) errors.push(`${f}: adresse factice`);
}
if (errors.length) { console.error('❌ Validation échouée:\n' + errors.join('\n')); process.exit(1); }
console.log(`✅ Données valides : ${enc.length} encouragements, ${gloss.length} termes, ${chrono.length} étapes, ${presidents.length} présidents, ${livres.length} livres, ${faq.length} FAQ, plans 7/30/90, ${quiz.length} quiz. Contenus : aucune mention « à vérifier/compléter », titres sans guillemets, descriptions ≤ 160.`);
