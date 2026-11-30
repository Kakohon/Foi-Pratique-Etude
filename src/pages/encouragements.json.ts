import type { APIRoute } from 'astro';
import { tousLesEncouragements, labelTheme } from '../lib/encouragements';
import { withBase } from '../lib/utils';

// Données allégées pour l'affichage client de l'encouragement du jour.
// Chargées à la demande : le HTML des pages reste léger (performance, SEO).
export const GET: APIRoute = () => {
  const items = tousLesEncouragements.map((e) => ({
    jour: e.jour,
    titre: e.titre,
    theme: e.theme,
    themeLabel: labelTheme(e.theme),
    themeUrl: withBase(`/encouragements/theme/${e.theme}/`),
    type: e.type,
    citation: e.citation,
    auteur: e.auteur,
    source: e.source,
    note: e.note,
    explication: e.explication,
    question: e.question,
    action: e.action,
    lien: { href: withBase(e.lien.href), label: e.lien.label },
    url: withBase(`/encouragements/${e.jour}/`),
  }));
  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
