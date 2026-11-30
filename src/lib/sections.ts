export interface SectionDef {
  id: string;
  title: string;
  href: string;
  description: string;
}

export const sections: SectionDef[] = [
  { id: 'decouvrir', title: 'Découvrir', href: '/decouvrir/', description: 'Premiers pas, sens de la pratique, questions fréquentes : une porte d’entrée sans engagement.' },
  { id: 'pratique', title: 'Pratiquer', href: '/pratique/', description: 'Pas à pas : Nam-myoho-renge-kyo, Gongyo, routine quotidienne, pratique en période difficile.' },
  { id: 'etude', title: 'Étudier', href: '/etude/', description: 'Sutra du Lotus, écrits de Nichiren, concepts essentiels, présidents de la SGI, méthode d’étude.' },
  { id: 'vivre-ensemble', title: 'Vivre ensemble', href: '/vivre-ensemble/', description: 'La communauté au Maroc : accueil, étudiants, entraide, activités et diversité.' },
  { id: 'besoins', title: 'Parcours par besoin', href: '/besoins/', description: 'Commencer par ce que l’on vit : difficulté, solitude, doute, arrivée, envie d’approfondir.' },
  { id: 'encouragements', title: 'Encouragements', href: '/encouragements/', description: '365 encouragements quotidiens : une phrase, une explication, une question, une action.' },
  { id: 'foi', title: 'Foi', href: '/foi/', description: 'Comprendre le sens de la foi, le Gohonzon, le karma, l’espoir et le message de Nichiren : des repères clairs, sans promesse magique.' },
  { id: 'transmission', title: 'Histoire et transmission', href: '/transmission/', description: 'Nikko Shonin, les écoles issues de Nichiren et la séparation de 1991 : faits datés, lectures attribuées.' },
  { id: 'concepts', title: 'Comprendre en profondeur', href: '/concepts/', description: 'Dix Tels, Dix Mondes, Ichinen Sanzen, Neuf Consciences et Nam-myoho-renge-kyo.' },
  { id: 'responsables', title: 'Responsables', href: '/responsables/', description: 'Accueillir, écouter, accompagner : guides éthiques et pratiques pour les responsables.' },
  { id: 'communaute', title: 'Communauté au Maroc', href: '/communaute/', description: 'Bienvenue, diversité et entraide.' },
  { id: 'activites', title: 'Activités et agenda', href: '/activites/', description: 'Rencontres et activités annoncées.' },
  { id: 'ressources-pratiques', title: 'Vie au Maroc', href: '/ressources-pratiques/', description: 'Repères pratiques.' },
  { id: 'entraide', title: 'Entraide', href: '/entraide/', description: 'Solidarité et limites.' },
  { id: 'ressources', title: 'Ressources', href: '/ressources/', description: 'Glossaire, FAQ, chronologies, bibliothèque, plans de lecture, téléchargements et contact.' },
  { id: 'a-propos', title: 'À propos', href: '/a-propos/', description: 'Mission, ligne éditoriale, politique de sources, mentions légales et confidentialité.' },
];

// Menu principal : les quatre grandes entrées éditoriales, puis les deux outils
// du quotidien. Tout le reste reste accessible par les hubs et le pied de page.
export const mainNav = [
  { title: 'Découvrir', href: '/decouvrir/' },
  { title: 'Pratiquer', href: '/pratique/' },
  { title: 'Étudier', href: '/etude/' },
  { title: 'Vivre ensemble', href: '/vivre-ensemble/' },
  { title: 'Encouragements', href: '/encouragements/' },
  { title: 'Ressources', href: '/ressources/' },
];

// Les quatre entrées de la page d'accueil.
export const quatreEntrees = [
  { id: 'decouvrir', title: 'Découvrir', href: '/decouvrir/', pitch: 'Je ne connais pas encore.', text: 'Ce qu’est le bouddhisme de Nichiren, Nam-myoho-renge-kyo, le Gongyo, la SGI. Sans jargon, sans engagement.' },
  { id: 'pratiquer', title: 'Pratiquer', href: '/pratique/', pitch: 'Je veux essayer ou tenir.', text: 'Réciter, apprendre le Gongyo, installer une routine, pratiquer les jours difficiles, seul ou en groupe.' },
  { id: 'etudier', title: 'Étudier', href: '/etude/', pitch: 'Je veux comprendre.', text: 'Sutra du Lotus, écrits de Nichiren, Dix Mondes, Ichinen Sanzen, Neuf Consciences, histoire et transmission.' },
  { id: 'vivre-ensemble', title: 'Vivre ensemble', href: '/vivre-ensemble/', pitch: 'Je cherche ma place.', text: 'Accueil au Maroc, étudiants, entraide, rencontres, diversité culturelle et accompagnement.' },
];

export function sectionTitle(id: string): string {
  return sections.find((s) => s.id === id)?.title ?? id;
}
