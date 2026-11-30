import encouragements from '../data/encouragements.json';
import themes from '../data/themes-encouragements.json';

export type Encouragement = (typeof encouragements)[number];
export type ThemeEncouragement = (typeof themes)[number];

export const tousLesEncouragements = encouragements as Encouragement[];
export const themesEncouragements = themes as ThemeEncouragement[];

export const moisLabels = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
];

export const groupesThemes = ['Vie quotidienne', 'Foi et pratique', 'Étude', 'Vivre ensemble'] as const;

/**
 * Jour du calendrier (1 à 365) pour une date locale.
 * Le calcul passe par Date.UTC pour éviter tout décalage lié au changement d'heure.
 * Année bissextile : le 29 février relit l'encouragement de la veille (jour 59) et
 * le calendrier se réaligne dès le 1er mars. Aucun jour n'est sauté.
 */
export function jourCalendaire(date: Date = new Date()): number {
  const y = date.getFullYear();
  const doy = Math.round((Date.UTC(y, date.getMonth(), date.getDate()) - Date.UTC(y, 0, 1)) / 86400000) + 1;
  const bissextile = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  if (!bissextile) return doy;
  if (doy === 60) return 59;
  return doy >= 61 ? doy - 1 : doy;
}

export function encouragementDuJour(date: Date = new Date()): Encouragement {
  return tousLesEncouragements[jourCalendaire(date) - 1] ?? tousLesEncouragements[0];
}

export function themeDe(slug: string): ThemeEncouragement | undefined {
  return themesEncouragements.find((t) => t.slug === slug);
}

export function labelTheme(slug: string): string {
  return themeDe(slug)?.label ?? slug;
}

export function encouragementsDuTheme(slug: string): Encouragement[] {
  return tousLesEncouragements.filter((e) => e.theme === slug);
}

export function encouragementsDuMois(mois: number): Encouragement[] {
  return tousLesEncouragements.filter((e) => e.mois === mois);
}

/** Trois autres encouragements du même thème, pour mailler les pages entre elles. */
export function voisinsDuTheme(e: Encouragement, n = 3): Encouragement[] {
  const liste = encouragementsDuTheme(e.theme).filter((x) => x.jour !== e.jour);
  const i = liste.findIndex((x) => x.jour > e.jour);
  const debut = i < 0 ? 0 : i;
  return [...liste.slice(debut), ...liste.slice(0, debut)].slice(0, n);
}

export function typeLabel(type: string): string {
  return type === 'citation' ? 'Citation sourcée' : 'Inspirée d’une source bouddhique';
}

/** Libellé de la ligne de source, selon que le passage est verbatim ou inspiré. */
export function sourceLine(author: string, ouvrage: string, reference: string, exact?: boolean): string {
  if (exact === false) {
    return `Inspirée de ${author} — ${ouvrage}. Paraphrase éditoriale, pas une citation textuelle. ${reference}`;
  }
  return `${author} — ${ouvrage}. ${reference}`;
}

/** Texte à afficher en gros : guillemets seulement pour une citation verbatim. */
export function quoteText(type: string, text: string): string {
  return type === 'citation' ? `« ${text} »` : text;
}
