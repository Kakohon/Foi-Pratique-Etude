// Validation des données structurées avant publication.
import fs from 'fs';
const read = (f) => JSON.parse(fs.readFileSync(`src/data/${f}`, 'utf8'));
let errors = [];
const enc = read('encouragements.json');
if (enc.length !== 30) errors.push(`encouragements: attendu 30, trouvé ${enc.length}`);
enc.forEach((e) => {
  if (!e.citation || !e.explication || !e.question || !e.action || !e.lien?.href) errors.push(`encouragement ${e.id}: champ manquant`);
  if (e.type === 'citation' && (!e.source?.ouvrage || !e.source?.reference)) errors.push(`encouragement ${e.id}: citation sans source précise`);
  if (e.type === 'reflexion' && e.source) errors.push(`encouragement ${e.id}: réflexion ne doit pas avoir de source canonique`);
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
// Vérifier que les liens internes des encouragements pointent vers des pages existantes (heuristique)
if (errors.length) { console.error('❌ Validation échouée:\n' + errors.join('\n')); process.exit(1); }
console.log(`✅ Données valides : ${enc.length} encouragements, ${gloss.length} termes, ${chrono.length} étapes, ${presidents.length} présidents, ${livres.length} livres, ${faq.length} FAQ, plans 7/30/90, ${quiz.length} quiz.`);
