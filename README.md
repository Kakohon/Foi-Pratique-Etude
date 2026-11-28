# Foi, Pratique et Étude

Ressource francophone communautaire d'accompagnement au **bouddhisme de Nichiren** tel que pratiqué dans la **Soka Gakkai Internationale (SGI)**.

> ⚠️ Ce site est une ressource **indépendante** : ni site officiel de la SGI, ni source doctrinale autonome. Il ne remplace ni l'accompagnement humain, ni l'étude en groupe, ni les responsables locaux, ni les publications officielles. La pratique ne remplace aucun soin ni accompagnement professionnel.

- **Français** en priorité ; structure **multilingue** prête (anglais en cours).
- Site **statique** (Astro), contenus en **Markdown**, données en **JSON**.
- Accessibilité **WCAG 2.2 AA** visée : contrastes, clavier, thème sombre/clair, taille de texte ajustable.
- Recherche globale, favoris locaux, journal, checklist, plans 7/30/90 jours, quiz.
- Aucune donnée personnelle collectée par défaut ; formulaires avec consentement explicite.

## Démarrage rapide

```bash
npm install        # installer les dépendances (Node >= 20)
npm run dev        # serveur de développement (http://localhost:4321)
npm run build      # build statique dans dist/
npm run preview    # prévisualiser le build
npm run validate   # valider les données JSON
npm run check:output  # vérifications techniques post-build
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
│   │   ├── foi/ pratique/ etude/ responsables/
│   │   ├── presidents/ sutra-du-lotus/ parcours/ a-propos/
│   │   └── encouragements/ nichiren/ livres/ faq/  (données JSON, voir src/data)
│   ├── data/              # données structurées JSON
│   │   ├── encouragements.json (30)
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
├── scripts/               # validation des données, vérifications post-build, base GitHub Pages
└── .github/workflows/     # déploiement continu GitHub Pages
```

## Modifier le contenu

- **Articles** : fichiers Markdown dans `src/content/<rubrique>/`. Frontmatter : `title`, `description`, `level` (débutant/intermédiaire/approfondissement), `order`, `updated`, `sources[]`. Le corps suit la trame : sections, exemple, questions de réflexion, action simple, « Pour aller plus loin », « Conseils pour les responsables ». Voir `docs/modeles/fiche-article.md`.
- **Données** : fichiers JSON dans `src/data/`. Après modification, lancer `npm run validate`.
- **Nouvel article** : créer le `.md`, puis il apparaît automatiquement dans la rubrique et la recherche.

## Déploiement

Le site est statique : déployable sur **Netlify**, **Vercel** ou **GitHub Pages**.

### Netlify / Vercel (recommandé, racine `/`)
- Build : `npm run build` — Dossier de publication : `dist`.
- Variables : `SITE_URL=https://votre-domaine` (optionnel).

### GitHub Pages (sous-chemin projet)
Le workflow `.github/workflows/deploy.yml` est fourni. Pour un site projet `https://<user>.github.io/Foi-Pratique-Etude` :
- Variables : `SITE_URL=https://<user>.github.io` et `BASE_PATH=/Foi-Pratique-Etude`.
- Le script `scripts/apply-base.mjs` réécrit les liens internes du HTML pour le sous-chemin.
- Activer Pages via « GitHub Actions » dans les paramètres du dépôt.

## Formulaires et analytics

- **Formulaires** (contact, newsletter) : sans endpoint, ils ouvrent le logiciel de messagerie (mailto), sans stockage. Pour un envoi réel, configurer `PUBLIC_FORM_ENDPOINT` (Formspree, Netlify Forms, backend dédié) et documenter le traitement dans la politique de confidentialité.
- **Analytics** : aucun par défaut. Optionnel sans cookies via `PUBLIC_ANALYTICS_URL` (Plausible / GoatCounter) + `PUBLIC_ANALYTICS_DOMAIN`.
- Voir `.env.example`.

## Accessibilité & performance

- Lien d'évitement, navigation clavier, focus visible, `prefers-reduced-motion`.
- Thème clair/sombre et taille de texte persistés localement.
- Liens externes en nouvel onglet (`rel="noopener noreferrer"`).
- Impression / export PDF des fiches (styles `@media print`).
- Tester : Lighthouse (performance/accessibilité), axe DevTools, navigation clavier.

## Multilingue

Le français est complet. L'anglais est amorcé (`/en/`, dictionnaire `src/i18n/ui.ts`). Pour ajouter une langue : compléter le dictionnaire, créer les pages `/<lang>/…` et traduire les contenus en respectant la charte.

## Fiabilité et éthique

- Aucune citation inventée ; sources exactes ; traductions de travail signalées.
- Distinction : textes canoniques / écrits de Nichiren / publications SGI / réflexions éditoriales.
- Pas de promesse de résultat ; pas de conseil médical/psychologique/juridique/financier.
- Voir `docs/charte-editoriale.md`, `docs/checklist-validation.md` et `src/content/a-propos/politique-sources.md`.

## Licence

- Code : **MIT** (voir `LICENSE`).
- Contenus originaux : **CC BY-NC-SA 4.0**.
- Les citations restent la propriété de leurs auteurs et éditeurs.
