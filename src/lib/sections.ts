export interface SectionDef {
  id: string;
  title: string;
  href: string;
  description: string;
}

export const sections: SectionDef[] = [
  { id: 'foi', title: 'Foi', href: '/foi/', description: 'Comprendre le sens de la foi, le Gohonzon, le karma, l’espoir et le message de Nichiren : des repères clairs, sans promesse magique.' },
  { id: 'pratique', title: 'Pratique', href: '/pratique/', description: 'Pas à pas : Nam-myoho-renge-kyo, Gongyo, routine quotidienne, pratique en période difficile.' },
  { id: 'etude', title: 'Étude', href: '/etude/', description: 'Sutra du Lotus, écrits de Nichiren, présidents de la SGI, méthode d’étude et bibliothèque.' },
  { id: 'transmission', title: 'Histoire et transmission', href: '/transmission/', description: 'Nikko Shonin, les écoles issues de Nichiren et la séparation de 1991 : faits datés, lectures attribuées.' },
  { id: 'concepts', title: 'Comprendre en profondeur', href: '/concepts/', description: 'Dix Tels, Dix Mondes, Ichinen Sanzen, Neuf Consciences et Nam-myoho-renge-kyo.' },
  { id: 'responsables', title: 'Responsables', href: '/responsables/', description: 'Accueillir, écouter, accompagner : guides éthiques et pratiques pour les responsables.' },
  { id: 'ressources', title: 'Ressources', href: '/ressources/', description: 'Glossaire, FAQ, chronologies, bibliothèque, plans de lecture, téléchargements et contact.' },
  { id: 'a-propos', title: 'À propos', href: '/a-propos/', description: 'Mission, ligne éditoriale, politique de sources, mentions légales et confidentialité.' },
];

// Menu principal : 6 entrées, le parcours en premier (point d'entrée débutant).
// « À propos » reste accessible via le pied de page ; « Foi » via les cartes d'accueil.
export const mainNav = [
  { title: 'Découvrir', href: '/parcours/' },
  { title: 'Pratiquer', href: '/pratique/' },
  { title: 'Étudier', href: '/etude/' },
  { title: 'Comprendre', href: '/concepts/' },
  { title: 'Responsables', href: '/responsables/' },
  { title: 'Ressources', href: '/ressources/' },
];

export function sectionTitle(id: string): string {
  return sections.find((s) => s.id === id)?.title ?? id;
}
