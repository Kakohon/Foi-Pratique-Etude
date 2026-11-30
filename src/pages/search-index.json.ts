import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { stripMarkdown, withBase } from '../lib/utils';
import glossaire from '../data/glossaire.json';
import faq from '../data/faq.json';
import encouragements from '../data/encouragements.json';

const collections = ['foi', 'pratique', 'etude', 'responsables', 'presidents', 'sutra-du-lotus', 'parcours', 'a-propos', 'concepts', 'transmission', 'vivre-ensemble'] as const;

export const GET: APIRoute = async () => {
  const items: any[] = [];
  for (const c of collections) {
    const entries = await getCollection(c);
    for (const e of entries) {
      if (e.data.draft) continue;
      items.push({
        title: e.data.title,
        url: withBase(`/${c}/${e.id}/`),
        description: e.data.description,
        section: c,
        level: e.data.level,
        text: stripMarkdown(e.body ?? ''),
      });
    }
  }
  const community = await import('../data/parcours-communautaires');
  const routes = { communaute: '/communaute/', diversite: '/communaute/diversite/', etudiants: '/etudiants/', jeunes: '/jeunes/', ressources: '/ressources-pratiques/', entraide: '/entraide/', membre: '/espace-membre/', admin: '/admin/' } as const;
  for (const key of Object.keys(routes) as (keyof typeof routes)[]) {
    const page = community.pages[key];
    items.push({ title: page.title, url: withBase(routes[key]), description: page.lead, section: 'communauté', level: 'débutant', text: page.sections.map(s => `${s.title} ${s.text}`).join(' ') });
  }
  items.push({ title: 'Activités et agenda', url: withBase('/activites/'), description: 'Trouver une activité près de chez moi.', section: 'communauté', level: 'débutant', text: 'rencontre calendrier ville langue activité' });
  // Glossaire entrée par entrée : chaque terme est trouvable par son nom.
  for (const t of glossaire) {
    items.push({
      title: t.terme,
      url: withBase('/ressources/glossaire/'),
      description: t.definition,
      section: 'ressources',
      level: 'débutant',
      text: `${t.terme} ${t.categorie} ${t.definition}`,
    });
  }
  // FAQ entrée par entrée.
  for (const f of faq) {
    items.push({
      title: f.question,
      url: withBase('/ressources/faq/'),
      description: f.reponse,
      section: 'ressources',
      level: 'débutant',
      text: `${f.question} ${f.reponse}`,
    });
  }
  // Encouragements entrée par entrée.
  for (const e of encouragements) {
    items.push({
      title: `${e.dateLabel} — ${e.titre}`,
      url: withBase(`/encouragements/${e.id}/`),
      description: e.explication,
      section: 'encouragements',
      level: 'débutant',
      text: `${e.citation} ${e.explication} ${e.question} ${e.action} ${e.auteur}`,
    });
  }
  const staticPages = [
    { title: 'Accueil', url: '/', description: 'Une porte d’entrée vers la foi, la pratique et l’étude dans le bouddhisme de Nichiren.', section: 'accueil', text: 'foi pratique étude gongyo encouragement responsables parcours' },
    { title: 'Chronologie de Nichiren Daishonin', url: '/nichiren/', description: 'La vie de Nichiren en 14 étapes : naissance, études, déclaration, persécutions, exils, héritage.', section: 'nichiren', text: 'nichiren chronologie 1222 1253 sado minobu perseculion exile' },
    { title: 'Encouragements quotidiens : 365 jours', url: '/encouragements/', description: 'Un encouragement par jour : citation sourcée ou réflexion éditoriale, explication, question et action.', section: 'encouragements', text: 'encouragement citation gosho reflexion quotidienne 365 calendrier themes' },
    { title: 'Découvrir le bouddhisme de Nichiren', url: '/decouvrir/', description: 'Parcours d’accueil en sept étapes : découvrir, comprendre, pratiquer, rencontrer.', section: 'decouvrir', text: 'decouvrir debutant parcours accueil gomon ni sept etapes nam-myoho-renge-kyo' },
    { title: 'Vivre ensemble au Maroc', url: '/vivre-ensemble/', description: 'Accueil, étudiants, Afrique de l’Ouest et du Centre, entraide, rencontres et accompagnement.', section: 'vivre-ensemble', text: 'communaute maroc etudiants immigres cote divoire afrique entraide rencontre accueil' },
    { title: 'Parcours par besoin', url: '/besoins/', description: 'Quinze parcours guidés selon ce que vous vivez : difficulté, solitude, doute, arrivée au Maroc.', section: 'besoins', text: 'besoin difficulte solitude doute arrivee etudiant immigre gongyo approfondir paix parcours' },
    { title: 'Glossaire', url: '/ressources/glossaire/', description: '50 termes essentiels du bouddhisme de Nichiren.', section: 'ressources', text: 'glossaire lexique termes daimoku gongyo gohonzon karma' },
    { title: 'FAQ', url: '/ressources/faq/', description: 'Questions fréquentes sur la foi, la pratique et le site.', section: 'ressources', text: 'faq questions frequentes' },
    { title: 'Bibliothèque de lecture', url: '/ressources/livres/', description: 'Livres essentiels et ressources officielles, classés par niveau.', section: 'ressources', text: 'livres bibliotheque lecture gosho sutra ikeda' },
    { title: 'Plans 7, 30 et 90 jours', url: '/ressources/plans/', description: 'Plans de lecture et de pratique progressifs.', section: 'ressources', text: 'plan 7 30 90 jours pratique lecture' },
    { title: 'Téléchargements et fiches', url: '/ressources/telechargements/', description: 'Fiches Gongyo, fiches d’étude, checklists, modèles de réunion à imprimer.', section: 'ressources', text: 'telechargement fiche gongyo etude checklist modele reunion pdf impression' },
    { title: 'Recherche', url: '/recherche/', description: 'Recherche globale dans le site.', section: 'recherche', text: 'recherche' },
    { title: 'Contact', url: '/contact/', description: 'Formulaire de contact et demande d’accompagnement.', section: 'contact', text: 'contact accompagnement orientation' },
    { title: 'Newsletter', url: '/newsletter/', description: 'Recevoir les encouragements par e-mail, avec consentement.', section: 'newsletter', text: 'newsletter abonnement encouragements email' },
    { title: 'Mes favoris', url: '/favoris/', description: 'Pages enregistrées localement dans votre navigateur.', section: 'favoris', text: 'favoris pages enregistrees' },
    { title: 'Journal de pratique', url: '/pratique/journal/', description: 'Journal personnel : gratitude, réflexion, objectifs, apprentissages, actions.', section: 'pratique', text: 'journal pratique gratitude reflexion objectif' },
    { title: 'Checklist hebdomadaire', url: '/pratique/checklist/', description: 'Checklist douce du pratiquant, semaine par semaine.', section: 'pratique', text: 'checklist hebdomadaire pratiquant' },
    { title: 'Quiz d’étude', url: '/etude/quiz/', description: 'Quiz bienveillant pour tester ses repères.', section: 'etude', text: 'quiz etude memorisation' },
  ];
  for (const p of staticPages) items.push({ ...p, url: withBase(p.url), level: 'débutant' });
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
};
