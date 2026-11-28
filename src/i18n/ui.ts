// Dictionnaire d'interface — français (priorité) puis anglais.
// Ajouter une langue : compléter `ui`, puis créer les pages /<lang>/...
export const defaultLang = 'fr';
export const languages = { fr: 'Français', en: 'English' } as const;
export type Lang = keyof typeof languages;

export const ui = {
  fr: {
    'nav.foi': 'Foi',
    'nav.pratique': 'Pratique',
    'nav.etude': 'Étude',
    'nav.responsables': 'Responsables',
    'nav.ressources': 'Ressources',
    'nav.apropos': 'À propos',
    'nav.recherche': 'Rechercher',
    'nav.menu': 'Menu',
    'nav.fermer': 'Fermer le menu',
    'theme.toggle': 'Changer de thème (clair / sombre)',
    'font.toggle': 'Ajuster la taille du texte',
    'skip': 'Aller au contenu principal',
    'home.title': 'Foi, Pratique et Étude',
    'home.tagline': 'Une porte d’entrée vers la foi, la pratique et l’étude dans le bouddhisme de Nichiren.',
    'readtime': 'min de lecture',
    'level.debutant': 'Débutant',
    'level.intermediaire': 'Intermédiaire',
    'level.approfondissement': 'Approfondissement',
    'sources': 'Sources et références',
    'favorites.add': 'Enregistrer cette page',
    'favorites.remove': 'Retirer des favoris',
    'print': 'Imprimer / PDF',
    'breadcrumb.home': 'Accueil',
    'footer.notice': 'Ressource indépendante d’accompagnement — ni site officiel de la SGI, ni source doctrinale autonome.',
    'search.placeholder': 'Rechercher une page, un terme, une question…',
    'search.results': 'résultat(s)',
    'search.empty': 'Aucun résultat. Essayez un autre mot, par exemple « gongyo », « karma » ou « réunion ».',
    'encouragement.today': 'Encouragement du jour',
    'lang.switch': 'English version (en cours)',
  },
  en: {
    'nav.foi': 'Faith',
    'nav.pratique': 'Practice',
    'nav.etude': 'Study',
    'nav.responsables': 'Leaders',
    'nav.ressources': 'Resources',
    'nav.apropos': 'About',
    'nav.recherche': 'Search',
    'nav.menu': 'Menu',
    'nav.fermer': 'Close menu',
    'theme.toggle': 'Toggle theme (light / dark)',
    'font.toggle': 'Adjust text size',
    'skip': 'Skip to main content',
    'home.title': 'Faith, Practice and Study',
    'home.tagline': 'A gateway to faith, practice and study in Nichiren Buddhism.',
    'readtime': 'min read',
    'level.debutant': 'Beginner',
    'level.intermediaire': 'Intermediate',
    'level.approfondissement': 'In-depth',
    'sources': 'Sources and references',
    'favorites.add': 'Save this page',
    'favorites.remove': 'Remove from saved pages',
    'print': 'Print / PDF',
    'breadcrumb.home': 'Home',
    'footer.notice': 'An independent support resource — not an official SGI website nor a standalone doctrinal source.',
    'search.placeholder': 'Search a page, a term, a question…',
    'search.results': 'result(s)',
    'search.empty': 'No results. Try another word, e.g. “gongyo”, “karma” or “meeting”.',
    'encouragement.today': 'Today’s encouragement',
    'lang.switch': 'Version française',
  },
} as const;

export function useTranslations(lang: Lang = defaultLang) {
  return function t(key: keyof (typeof ui)['fr']): string {
    return (ui[lang] as Record<string, string>)[key] ?? ui.fr[key];
  };
}
