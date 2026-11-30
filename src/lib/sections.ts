export interface SectionDef {
  id: string;
  title: string;
  href: string;
  description: string;
}

export const sections: SectionDef[] = [
  { id: 'decouvrir', title: 'Découvrir', href: '/decouvrir/', description: 'Comprendre sans jargon et avancer librement.' },
  { id: 'pratique', title: 'Pratiquer', href: '/pratique/', description: 'Installer une pratique réaliste dans la vie quotidienne.' },
  { id: 'etude', title: 'Étudier', href: '/etude/', description: 'Approfondir avec méthode, repères et sources.' },
  { id: 'vivre-ensemble', title: 'Vivre ensemble', href: '/vivre-ensemble/', description: 'Trouver sa place, créer du lien et contribuer au Maroc.' },
  { id: 'besoins', title: 'Parcours par besoin', href: '/besoins/', description: 'Commencer par ce que l’on vit aujourd’hui.' },
  { id: 'encouragements', title: 'Encouragements', href: '/encouragements/', description: '365 jours pour faire un pas concret.' },
  { id: 'foi', title: 'Foi', href: '/foi/', description: 'Repères sur la foi, l’espoir et le message de Nichiren.' },
  { id: 'transmission', title: 'Histoire et transmission', href: '/transmission/', description: 'Repères historiques vérifiés et lectures attribuées.' },
  { id: 'concepts', title: 'Comprendre en profondeur', href: '/concepts/', description: 'Dix Tels, Dix Mondes, Ichinen Sanzen et Neuf Consciences.' },
  { id: 'responsables', title: 'Responsables', href: '/responsables/', description: 'Accueillir et accompagner avec écoute et éthique.' },
  { id: 'communaute', title: 'Communauté au Maroc', href: '/communaute/', description: 'Bienvenue, diversité et entraide.' },
  { id: 'activites', title: 'Activités et agenda', href: '/activites/', description: 'Rencontres et activités confirmées.' },
  { id: 'ressources-pratiques', title: 'Vie au Maroc', href: '/ressources-pratiques/', description: 'Repères pratiques à vérifier auprès des organismes compétents.' },
  { id: 'entraide', title: 'Entraide', href: '/entraide/', description: 'Solidarité, consentement et limites.' },
  { id: 'ressources', title: 'Ressources', href: '/ressources/', description: 'Glossaire, FAQ, bibliothèque et outils.' },
  { id: 'a-propos', title: 'À propos', href: '/a-propos/', description: 'Mission, sources, confidentialité et contact.' },
];

export const mainNav = [
  { title: 'Découvrir', href: '/decouvrir/' },
  { title: 'Pratiquer', href: '/pratique/' },
  { title: 'Étudier', href: '/etude/' },
  { title: 'Vivre ensemble', href: '/vivre-ensemble/' },
  { title: 'Selon mon besoin', href: '/besoins/' },
  { title: 'Aujourd’hui', href: '/encouragements/' },
];

export const quatreEntrees = [
  { id: 'decouvrir', title: 'Découvrir', href: '/decouvrir/', pitch: 'Je ne connais pas encore.', text: 'Comprendre le bouddhisme de Nichiren, Nam-myoho-renge-kyo et la SGI, sans jargon ni engagement.' },
  { id: 'pratiquer', title: 'Pratiquer', href: '/pratique/', pitch: 'Je veux essayer ou tenir.', text: 'Commencer petit, apprendre le Gongyo et installer une routine qui respecte votre vie réelle.' },
  { id: 'etudier', title: 'Étudier', href: '/etude/', pitch: 'Je veux comprendre.', text: 'Approfondir les enseignements avec une méthode progressive, des exemples et des sources.' },
  { id: 'vivre-ensemble', title: 'Vivre ensemble', href: '/vivre-ensemble/', pitch: 'Je cherche ma place.', text: 'Rencontrer, s’entraider et contribuer au Maroc dans une communauté diverse et respectueuse.' },
];

export function sectionTitle(id: string): string {
  return sections.find((s) => s.id === id)?.title ?? id;
}
