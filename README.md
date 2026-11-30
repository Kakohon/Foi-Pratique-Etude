# Foi, Pratique et Étude

Ressource francophone communautaire d'accompagnement au **bouddhisme de Nichiren** tel que pratiqué dans la **Soka Gakkai Internationale (SGI)**.

> ⚠️ Ce site est une ressource **indépendante** : ni site officiel de la SGI, ni source doctrinale autonome. Il ne remplace ni l'accompagnement humain, ni l'étude en groupe, ni les responsables locaux, ni les publications officielles. La pratique ne remplace aucun soin ni accompagnement professionnel.

- **Français** en priorité ; structure **multilingue** prête (anglais en cours).
- Site **statique** (Astro), contenus en **Markdown**, données en **JSON**.
- Accessibilité **WCAG 2.2 AA** visée : contrastes, clavier, thème sombre/clair, taille de texte ajustable.
- Recherche globale, favoris locaux, journal, checklist, plans 7/30/90 jours, quiz.
- **365 encouragements quotidiens** calendaires : 13 citations sourcées (Nichiren, Ikeda, Toda) + 352 réflexions inspirées de sources bouddhiques nommées (Nichiren, Sutra du Lotus, Makiguchi, Toda, Ikeda, Zhiyi, Xuanzang), jamais présentées comme des citations canoniques. Voir `docs/encouragements-sources.md`.
- **365 encouragements quotidiens** (12 pages mois + 42 pages thème), parcours d'accueil en 7 étapes, **15 parcours par besoin** (`/besoins/`).
- Quatre grandes entrées éditoriales : **Découvrir / Pratiquer / Étudier / Vivre ensemble** (`/decouvrir/`, `/pratique/`, `/etude/`, `/vivre-ensemble/`).
- Aucune donnée personnelle collectée par défaut ; contact via GitHub Issues, newsletter désactivée tant qu'aucun service n'est configuré.
- Repères d'urgence signalés (3114, 15 ou 112, 119, 3919) ; la pratique ne remplace jamais un soin.

## Démarrage rapide

```bash
npm install        # installer les dépendances (Node >= 20)
npm run dev        # serveur de développement (http://localhost:4321)
npm run build      # build statique dans dist/
npm run preview    # prévisualiser le build
npm run validate   # valider les données JSON
npm run check:output  # vérifications techniques post-build
npm run preflight  # diagnostic d'environnement (à lancer si un build échoue)
npm test           # validate + build + check:output
```

## Structure du dépôt

```text
/
├── README.md / CONTRIBUTING.md / CODE_OF_CONDUCT.md / LICENSE
├── package.json / astro.config.mjs / tsconfig.json
├── src/
│   ├── assets/            # visuels
│   ├── components/        # composants Astro (en-tête, cartes, chronologie, quiz…)
│   ├── content/           # contenus Markdown par rubrique
│   │   ├── foi/ pratique/ etude/ transmission/ responsables/
│   │   ├── presidents/ sutra-du-lotus/ concepts/ parcours/ a-propos/ vivre-ensemble/
│   │   └── encouragements/ nichiren/ livres/ faq/  (données JSON, voir src/data)
│   ├── data/              # données structurées JSON
│   │   ├── encouragements.json (365, généré : voir src/data/encouragements-parts/)
│   │   ├── chronologie-nichiren.json (14)
│   │   ├── presidents.json (3)
│   │   ├── livres.json (16)
│   │   ├── glossaire.json (50)
│   │   ├── faq.json (16)
│   │   ├── plans.json (7/30/90)
│   │   └── quiz.json (10)
│   ├── i18n/              # dictionnaire d'interface fr/en
│   ├── layouts/           # BaseLayout, ArticleLayout
│   ├── lib/               # utilitaires (base, temps de lecture, chemins)
│   ├── pages/             # pages Astro (accueil, rubriques, recherche, contact…)
│   └── styles/            # charte graphique CSS
├── public/                # favicon, images, assets statiques
├── docs/                  # charte éditoriale, checklists, maquettes, modèles, plan 90 jours
├── scripts/               # validation des données et vérifications post-build
└── .github/workflows/     # déploiement continu GitHub Pages
```

## Modifier le contenu

- **Articles** : fichiers Markdown dans `src/content/<rubrique>/`. Frontmatter : `title`, `description` (70 à 160 caractères, phrase complète), `level` (débutant/intermédiaire/approfondissement), `order`, `sources[]`, et éventuellement `review: {status, by, date}` (`en-relecture` par défaut). Ne renseignez `updated` qu'après une modification réelle : aucune date n'est affichée sans elle. Le corps suit la trame : sections, exemple, questions de réflexion, action simple, « Pour aller plus loin », « Conseils pour les responsables ». Voir `docs/modeles/fiche-article.md`.
- **Données** : fichiers JSON dans `src/data/`. Après modification, lancer `npm run validate`.
- **Nouvel article** : créer le `.md`, puis il apparaît automatiquement dans la rubrique et la recherche.

## Déploiement

Le site est statique : déployable sur **Netlify**, **Vercel** ou **GitHub Pages**.

### Vercel (recommandé, racine `/`)

Le fichier `vercel.json` à la racine fixe la configuration : framework `astro`, `npm ci`, `npm run build`, sortie `dist`, `BASE_PATH=/`.

- **Aucune variable n'est obligatoire.** L'URL de production est détectée automatiquement (`VERCEL_PROJECT_PRODUCTION_URL`) et sert de canonical, d'`og:url` et de base au sitemap.
- Pour forcer une origine (domaine personnalisé, aperçus), définir `SITE_URL=https://votre-domaine` dans *Settings → Environment Variables*. La valeur est normalisée : `mon-site.vercel.app`, `https://mon-site.vercel.app` et `https://mon-site.vercel.app/` donnent le même résultat, et une valeur inutilisable est ignorée avec un avertissement plutôt que de faire échouer le build.
- Ne définir `BASE_PATH` que si le site est servi sous un sous-chemin (ce n'est pas le cas sur Vercel).

Cas d'échec les plus fréquents, et leur symptôme :

| Symptôme dans le log Vercel | Cause | Correction |
|---|---|---|
| `! site: Invalid url` | `SITE_URL` saisi sans `https://` | Corrigé automatiquement depuis cette version ; vérifier quand même la variable |
| Canonical et sitemap pointant vers `kakohon.github.io` | Aucune URL fournie hors Vercel (aperçu local, autre CI) | Définir `SITE_URL`, ou construire sur Vercel pour la détection automatique |
| Liens internes en `/Foi-Pratique-Etude/…` | `BASE_PATH` resté à la valeur GitHub Pages | Mettre `BASE_PATH=/` sur Vercel (`vercel.json` le fait déjà) |
| `npm ci` en échec | `package-lock.json` désynchronisé de `package.json` | `npm install` en local puis commit du lockfile |
| Build tué (mémoire) | Image ou dépendance lourde | `vercel.json` fixe déjà `NODE_OPTIONS=--max-old-space-size=4096` |

### Netlify

- Build : `npm run build` — Dossier de publication : `dist`.
- Variable facultative : `SITE_URL=https://votre-domaine`.

### Diagnostic

`npm run preflight` affiche l'environnement réel (Node, plateforme), les variables de build, l'URL canonique résolue, la validité des 8 fichiers JSON et la présence des dépendances. À lancer en premier si un build échoue sur une plateforme : la sortie dit quoi corriger.

### GitHub Pages (sous-chemin projet)

Le workflow `.github/workflows/deploy.yml` est fourni. Pour un site projet `https://<user>.github.io/Foi-Pratique-Etude` :
- Variables : `SITE_URL=https://<user>.github.io` et `BASE_PATH=/Foi-Pratique-Etude`.
- La base est appliquée à la construction : `withBase()` pour les liens des composants, plugin `remarkBase()` pour les liens Markdown. Aucune réécriture du HTML après coup (l'ancien `apply-base.mjs` a été supprimé : il doublait le préfixe).
- **Pages doit être activé dans *Settings → Pages → Source : GitHub Actions***, sinon l'étape `configure-pages` échoue avec `Get Pages site failed`.
- Vérification rapide : `SITE_URL=https://<user>.github.io BASE_PATH=/Foi-Pratique-Etude npm run build`, puis chercher `/Foi-Pratique-Etude/Foi-Pratique-Etude/` dans `dist/` (doit être vide).

## Formulaires et analytics

- **Contact** : aucun formulaire privé actif ; les issues GitHub sont publiques et réservées aux questions sans données personnelles.
- **Newsletter** : désactivée. Son activation exige une implémentation et une validation distinctes, notamment du consentement et de la désinscription.
- **Flux RSS** : `/rss.xml` diffuse les 365 encouragements quotidiens sans collecte de données.
- **Analytics** : aucun outil de suivi tiers n’est activé.
- Voir `.env.example`.

## Accessibilité & performance

- Lien d'évitement, navigation clavier, focus visible, `prefers-reduced-motion`.
- Thème clair/sombre et taille de texte persistés localement.
- Liens externes en nouvel onglet (`rel="noopener noreferrer"`).
- Impression / export PDF des fiches (styles `@media print`).
- Tester : Lighthouse (performance/accessibilité), axe DevTools, navigation clavier.

## Multilingue

Le français est complet. L'anglais est amorcé (`/en/`, dictionnaire `src/i18n/ui.ts`) et marqué `noindex` avec `hreflang` réciproque tant qu'il reste une page de présentation. Pour ajouter une langue : compléter le dictionnaire, créer les pages `/<lang>/…` et traduire les contenus en respectant la charte.

## Fiabilité et éthique

- Aucune citation inventée ; sources exactes ; traductions de travail signalées.
- Distinction : textes canoniques / écrits de Nichiren / publications SGI / réflexions éditoriales.
- Pas de promesse de résultat ; pas de conseil médical/psychologique/juridique/financier.
- Voir `docs/charte-editoriale.md`, `docs/checklist-validation.md` et `src/content/a-propos/politique-sources.md`.

## Licence

- Code : **MIT** (voir `LICENSE`).
- Contenus originaux : **CC BY-NC-SA 4.0**.
- Les citations restent la propriété de leurs auteurs et éditeurs.

## Parcours communautaires au Maroc

Les pages communauté, agenda, étudiants, jeunes, entraide et vie au Maroc complètent les ressources de foi, pratique et étude sans inscription. L’agenda public ne publie aucune activité ; `src/data/activites.json` doit rester vide ; les autres fichiers communautaires vides ne contiennent aucune donnée personnelle. Les comptes, annuaire, inscriptions, rappels et outils de gestion ne sont pas implémentés. Un formulaire de contact nécessite une implémentation privée et des politiques validées avant activation ; GitHub Issues est public.

Les livrables de conception, les maquettes, les 30 idées d'activités, les 50 idées de contenus et le plan à 90 jours sont dans [docs/plan-communautaire.md](docs/plan-communautaire.md). Voir aussi les politiques et modèles dans `docs/` ; les documents de confidentialité sont des propositions à valider avant toute collecte.

La [checklist de lancement et les plans opérationnels](docs/lancement-finalisation.md) recensent les vérifications et les décisions bloquantes avant publication. L’état public est accessible sur `/etat-du-site/`.
