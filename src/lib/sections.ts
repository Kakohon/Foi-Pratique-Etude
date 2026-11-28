export interface SectionDef {
  id: string;
  title: string;
  href: string;
  description: string;
}

export const sections: SectionDef[] = [
  { id: 'foi', title: 'Foi', href: '/foi/', description: 'Comprendre le sens de la foi, le Gohonzon, les dix états de vie, le karma et le message de Nichiren.' },
  { id: 'pratique', title: 'Pratique', href: '/pratique/', description: 'Pas à pas : Nam-myoho-renge-kyo, Gongyo, routine quotidienne, pratique en période difficile.' },
  { id: 'etude', title: 'Étude', href: '/etude/', description: 'Sutra du Lotus, écrits de Nichiren, présidents de la SGI, méthode d’étude et bibliothèque.' },
  { id: 'concepts', title: 'Comprendre en profondeur', href: '/concepts/', description: 'Dix Tels, Dix Mondes, Ichinen Sanzen, Neuf Consciences et Nam-myoho-renge-kyo.' },
  { id: 'responsables', title: 'Responsables', href: '/responsables/', description: 'Accueillir, écouter, accompagner : guides éthiques et pratiques pour les responsables.' },
  { id: 'ressources', title: 'Ressources', href: '/ressources/', description: 'Glossaire, FAQ, chronologies, bibliothèque, plans de lecture, téléchargements et contact.' },
  { id: 'a-propos', title: 'À propos', href: '/a-propos/', description: 'Mission, ligne éditoriale, politique de sources, mentions légales et confidentialité.' },
];

export const mainNav = sections.map((s) => ({ title: s.title, href: s.href }));

export function sectionTitle(id: string): string {
  return sections.find((s) => s.id === id)?.title ?? id;
}
