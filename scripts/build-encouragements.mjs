// Génère src/data/encouragements.json (365 jours) à partir de deux sources :
//   1. src/data/encouragements-base.json  → jours 1 à 30 (12 citations sourcées + 18 réflexions)
//   2. src/data/encouragements-parts/*.psv → jours 31 à 365 (réflexions éditoriales originales)
//
// Format d'une ligne du fichier .psv (séparateur « | », 6 ou 7 champs) :
//   jour|theme|titre|reflexion|explication|question|action[|lienHref]
//
// Le thème de chaque jour est imposé par le calendrier (rotation de 42 thèmes).
// Le script vérifie que le thème rédigé correspond au thème attendu : impossible
// de publier un encouragement hors thème sans le savoir.
//
// Règle d'or : aucune citation inventée. Les jours 31 à 365 sont des réflexions
// originales de la rédaction, signalées comme telles (type « reflexion »).
import fs from 'fs';

const AUTEUR = 'Rédaction Foi, Pratique et Étude';
const NOTE = 'Réflexion éditoriale originale de la rédaction : ne constitue pas une citation canonique.';

// Ordre de rotation des 42 thèmes : alterne vie quotidienne, pratique, étude, communauté.
export const ROTATION = [
  'espoir-courage', 'nam-myoho-renge-kyo', 'bouddheite', 'etudiants',
  'difficultes-epreuves', 'gongyo', 'dix-mondes', 'maroc',
  'transformation-interieure', 'foi-action', 'ichinen-sanzen', 'immigres',
  'sagesse-discernement', 'etude', 'neuf-consciences', 'afrique-ouest-centre',
  'compassion-bienveillance', 'perseverance', 'vie-nichiren', 'diversite-culturelle',
  'responsabilite', 'karma-causalite', 'vie-presidents', 'jeunesse',
  'paix-interieure', 'kosen-rufu', 'soka-gakkai-sgi', 'dialogue',
  'relations-humaines', 'dignite-de-la-vie', 'famille', 'respect-soi-autres',
  'etudes-reussite', 'travail-vocation', 'sante-bien-etre', 'solitude-lien-social',
  'doute-questionnement', 'gratitude', 'joie', 'paix',
  'contribution-societe', 'paix-mondiale',
];

const MOIS = [
  ['janvier', 31], ['février', 28], ['mars', 31], ['avril', 30], ['mai', 31], ['juin', 30],
  ['juillet', 31], ['août', 31], ['septembre', 30], ['octobre', 31], ['novembre', 30], ['décembre', 31],
];

/** Jour du calendrier (1-365) → mois (1-12) et libellé de date, année de référence non bissextile. */
export function dateDuJour(jour) {
  let reste = jour;
  for (let m = 0; m < MOIS.length; m++) {
    if (reste <= MOIS[m][1]) {
      return { mois: m + 1, moisLabel: MOIS[m][0], jourDuMois: reste, dateLabel: `${reste === 1 ? '1er' : reste} ${MOIS[m][0]}` };
    }
    reste -= MOIS[m][1];
  }
  throw new Error(`jour hors calendrier : ${jour}`);
}

const themes = JSON.parse(fs.readFileSync('src/data/themes-encouragements.json', 'utf8'));
const themeMap = new Map(themes.map((t) => [t.slug, t]));
if (themes.length !== 42) throw new Error(`42 thèmes attendus, trouvé ${themes.length}`);
for (const slug of ROTATION) if (!themeMap.has(slug)) throw new Error(`thème inconnu dans la rotation : ${slug}`);

const base = JSON.parse(fs.readFileSync('src/data/encouragements-base.json', 'utf8'));
const dossier = 'src/data/encouragements-parts';
const psv = fs.readdirSync(dossier).filter((f) => f.endsWith('.psv')).sort()
  .map((f) => fs.readFileSync(`${dossier}/${f}`, 'utf8')).join('\n');

const errors = [];
const entries = [];

for (const e of base) {
  if (!e.titre || !e.theme) errors.push(`base ${e.id} : titre ou thème manquant`);
  if (!themeMap.has(e.theme)) errors.push(`base ${e.id} : thème inconnu ${e.theme}`);
  entries.push({ ...e, ...dateDuJour(e.jour) });
}

const lignes = psv.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
for (const ligne of lignes) {
  const parts = ligne.split('|').map((s) => s.trim());
  if (parts.length < 6 || parts.length > 7) { errors.push(`ligne mal formée (${parts.length} champs) : ${ligne.slice(0, 60)}`); continue; }
  const [jourRaw, theme, titre, reflexion, explication, question, action, lienHref] = parts;
  const jour = Number(jourRaw);
  if (!Number.isInteger(jour) || jour < 31 || jour > 365) { errors.push(`jour invalide : ${jourRaw}`); continue; }
  const attendu = ROTATION[(jour - 1) % 42];
  if (theme !== attendu) { errors.push(`jour ${jour} : thème « ${theme} » alors que le calendrier attend « ${attendu} »`); continue; }
  const t = themeMap.get(theme);
  const lien = lienHref ? { href: lienHref, label: t.lien.label } : t.lien;
  entries.push({
    id: jour, jour, titre, theme, type: 'reflexion',
    citation: reflexion, auteur: AUTEUR, source: null, note: NOTE,
    explication, question, action, lien, ...dateDuJour(jour),
  });
}

entries.sort((a, b) => a.jour - b.jour);

// --- Contrôles de complétude et de qualité rédactionnelle ---
if (entries.length !== 365) errors.push(`365 encouragements attendus, trouvé ${entries.length}`);
const vus = new Set();
for (let j = 1; j <= 365; j++) {
  const e = entries.find((x) => x.jour === j);
  if (!e) { errors.push(`jour ${j} absent`); continue; }
  if (vus.has(e.id)) errors.push(`identifiant dupliqué : ${e.id}`);
  vus.add(e.id);
  if (e.id !== e.jour) errors.push(`jour ${j} : id ${e.id} différent du jour`);
  if (e.titre.length > 60) errors.push(`jour ${j} : titre trop long (${e.titre.length})`);
  if (e.citation.length > 320) errors.push(`jour ${j} : citation/réflexion trop longue (${e.citation.length})`);
  if (e.explication.length < 60) errors.push(`jour ${j} : explication trop courte (${e.explication.length})`);
  if (e.explication.length > 520) errors.push(`jour ${j} : explication trop longue (${e.explication.length})`);
  if (!/[?？]$/.test(e.question)) errors.push(`jour ${j} : la question ne se termine pas par un point d'interrogation`);
  if (e.action.length < 15) errors.push(`jour ${j} : action trop vague`);
  if (!e.lien?.href?.startsWith('/') || !e.lien.href.endsWith('/')) errors.push(`jour ${j} : lien interne invalide ${e.lien?.href}`);
  if (e.type === 'citation' && (!e.source?.ouvrage || !e.source?.reference)) errors.push(`jour ${j} : citation sans source précise`);
  if (e.type === 'reflexion' && e.source) errors.push(`jour ${j} : une réflexion ne doit pas porter de source canonique`);
  for (const interdit of ['à vérifier', 'à compléter', 'à valider', 'TODO', 'Lorem']) {
    if (JSON.stringify(e).includes(interdit)) errors.push(`jour ${j} : mention interdite « ${interdit} »`);
  }
}
const titres = new Map();
for (const e of entries) {
  const cle = e.titre.toLowerCase();
  if (titres.has(cle)) errors.push(`titre dupliqué (« ${e.titre} ») jours ${titres.get(cle)} et ${e.jour}`);
  titres.set(cle, e.jour);
}
const comptes = {};
for (const e of entries) comptes[e.theme] = (comptes[e.theme] ?? 0) + 1;
for (const t of themes) if ((comptes[t.slug] ?? 0) < 5) errors.push(`thème ${t.slug} : seulement ${comptes[t.slug] ?? 0} jours (minimum 5)`);

if (errors.length) {
  console.error('❌ Génération des encouragements échouée :\n' + errors.slice(0, 40).join('\n'));
  process.exit(1);
}

fs.writeFileSync('src/data/encouragements.json', JSON.stringify(entries, null, 2) + '\n');
const citations = entries.filter((e) => e.type === 'citation').length;
console.log(`✅ 365 encouragements générés : ${citations} citations sourcées, ${365 - citations} réflexions éditoriales, 42 thèmes.`);
console.log('Répartition : ' + themes.map((t) => `${t.slug}=${comptes[t.slug]}`).join(', '));
