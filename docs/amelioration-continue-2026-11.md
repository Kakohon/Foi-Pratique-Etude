# Foi, Pratique et Étude — amélioration produit, novembre 2026

Date : 30 novembre 2026. Branche : `arena/9b2c0b85-foi-pratique-etude`. Build de référence : **573 pages HTML** vérifiées par `check:output`, `validate` ✅.

Ce document consolide les 15 livrables de la mission continue : diagnostic, architecture, plan des 365 encouragements, articles, parcours, pages, réécriture, fonctionnalités, design, accessibilité, SEO, plan 90 jours et checklist de publication.

---

## 1. Diagnostic complet du site actuel

### Ce qui fonctionne bien (à garder)
- **Fiabilité éditoriale** : `scripts/validate-data.mjs` bloque citations non sourcées, mentions « à vérifier », descriptions tronquées ; `check-output.mjs` bloque liens internes cassés, titres/descriptions manquants, pages communautaires non vides. 573 pages passent les deux.
- **Charte de fontes et thème** : clair/sombre + taille de texte ajustable, contrastes AA visés, skip-link, focus-visible. À conserver.
- **Architecture de contenus** : ~110 articles Markdown structurés (Foi / Pratique / Étude / Transmission / Responsables / Concepts / Parcours / À propos), recherche globale, favoris locaux, journal, quiz, plans 7-30-90 jours, glossaire (50), FAQ (16).
- **Garde-fous psychique** : aucun témoignage local, aucun nombre d’urgence erroné contestable, JSON communautaires vides obligatoires (rien de publié sans consentement), newsletter désactivée sans configuration.

### Ce qui manquait (état avant cette itération)
- Architecture éditoriale sur **8 rubriques d’égale importance**, sans hiérarchie de destination claire pour un nouveau visiteur.
- **Aucun parcours d’entrée explicite** : l’accueil proposait 9 étapes, sans durée ni résultat attendu.
- **Basse chaleur** : pas de visuel humain, pas de bandeau de bienvenue, pas de formulation directe « vous êtes attendu(e) ».
- **Encouragements limités à 30**, rotation par calcul de jours epoch plutôt que par calendrier stable.
- Aucune entrée « par besoin » ; étudiants et immigrés traités en fin de page, pas en entrée.
- Navigateur d’accueil trop technique pour les publics cibles.
- Pages thématiques absentes (jours de l’année, thèmes).

### Ce qui était trop abstrait / trop complexe (constat)
- Accueil-rubriques sans réponse à « par où commencer ? ».
- Libellés conceptuels dominants ; peu d’aide concrète pour « je viens d’arriver au Maroc » ou « je suis étudiant perdu ».
- Encouragements sans calendrier : impossible de dire « aujourd’hui » de façon stable.
- Recherche sans « par besoin ».

### Ce qui n’était pas assez chaleureux (constat)
- Pas de visage humain, pas de « bienvenue » directe, pas de langage de l’accueil.
- Parcours éclatés en rubriques ; aucune invitation à souffler.

### Ce qui n’était pas assez pratique (constat)
- Pas de parcours en étapes datées, avec durée et action.
- Actions concrètes diluées dans des articles trop denses pour les débutants.

### Ce qui ne parlait pas assez aux étudiants et immigrés (constat)
- Aucune page d’entrée dédiée « arrivée au Maroc » avec parcours, logement, budget, langue ; aucun renvoi explicite vers consulat / préfecture / université.
- Glossaire et FAQ pédagogiques mais peu contextualisés pour une installation marocaine.

### Ce qui ne reflétait pas assez la diversité (constat)
- Une seule illustration communautaire générique ; aucun visuel représentant l’Afrique de l’Ouest/Centre et le Maroc dans le cadre des rencontres.

### Ce qui ne reliait pas assez pratique ↔ quotidien ↔ paix (constat)
- Contenus riches mais parfois disjoints : foi mise en méthode, pratique mise à part, "Vivre ensemble" faible.
- Peu de liens vers actions de service, citoyenneté, dialogue familial.
- Encouragements sans dimension d’action quotidienne disciplinée.

### Classé par priorité

**P0 (bloquants publics)** :
1. Architecture éditoriale explicite (4 entrées) + parcours d’accueil 7 étapes.
2. 365 encouragements calendaires + navigation par mois et thème.
3. Visuel et langage d’accueil chaleureux ; ton non scolaire.
4. Pages dédiées étudiants / immigrés au Maroc ; renvoi systématique aux sources officielles (consulat, préfecture, université).

**P1 (fort impact)** :
5. Parcours par besoin (15).
6. Enrichissement des 10 articles prioritaires manquants ; lien interne systématique.
7. Design chaleureux : bandeau bienvenue, badges d’activité, chips de besoins.
8. Recherche étendue à Vivre ensemble / Besoins / Découvrir.

**P2 (moyen terme)** :
9. Témoignages modérés + galerie avec consentement ; checklist responsable complétée ; journal de pratique intégré ; espace membre réel (Supabase) ; PDF A4 ; multilingue anglais complet ; newsletter activée (avec consentement) ; p11y/axe CI ; Lighthouse ; Dependabot ; pages 404 pédagogiques ; sitemap linguistique.

---

## 2. Nouvelle architecture éditoriale

Quatre grandes entrées, une seule promesse d’accueil. Tout le reste devient ressource transversale.

| Entrée | Public | Intention | Exemple de contenus |
|---|---|---|---|
| **Découvrir** `/decouvrir/` | Premier visiteur | Comprendre sans engagement, en 7 étapes | Bienvenue, Nam-myoho-renge-kyo, Gongyo, Gohonzon, kosen-rufu, FAQ, parcours d’accueil |
| **Pratiquer** `/pratique/` | Débutants et reprise | Installer et tenir la pratique | Premiers pas, apprendre le Gongyo, routine, journal, checklist nouveau pratiquant, pratique en période difficile, seul/en famille/en groupe |
| **Étudier** `/etude/` | Curieux et responsables | Comprendre avec rigueur | Sutra du Lotus, écrits, Dix Mondes, Ichinen Sanzen, Neuf Consciences, présidents, méthode d’étude, glossaire, quiz, parcours, bibliothèque |
| **Vivre ensemble** `/vivre-ensemble/` | Communauté au Maroc | Se rencontrer, s’entraider, trouver sa place | Bienvenue, étudiants, immigrés, Afrique de l’Ouest/Centre, diversité, activités, entraide, jeunesse, contact |

**Outils transversaux** : encouragements 365, parcours par besoin (`/besoins/`), recherche, favoris, journal, glossaire, chronologie, téléchargements, plans, quiz.

**Archives et fidélité** : les rubriques Foi / Transmission / Concepts / Présidents / Sutra du Lotus / Parcours / À propos sont conservées mais reliées depuis Découvrir / Étudier / Vivre ensemble ; elles ne sont plus les premières portes.

**Arborescence cible (extraits)** :
```
/decouvrir/                              # portes d'entrée + parcours 7 étapes
/pratique/                               # hub Pratiquer (existant)
/etude/                                  # hub Étudier (existant)
/vivre-ensemble/                         # hub + etudiant-au-maroc, immigre-au-maroc, trouver-une-activite
/besoins/                                # 15 parcours guidés + /besoins/[slug]/
/encouragements/                         # index 365 + /mois/[1-12]/ + /theme/[42 thèmes]/ + /[jour 1-365]/
/encouragements.json                     # endpoint JSON allégé pour le composant client
```

---

## 3. Plan des 365 encouragements quotidiens

### Structure et méthode
- **Contrat de données** (`scripts/build-encouragements.mjs`) : chaque jour 31–365 suit `ROTATION[(jour-1) % 42]` ; ordre fixe et reproductible ; **jours 1–30 = base éditoriale d’origine** (13 citations sourcées, 17 réflexions inspirées + 1 citation Toda (jour 252)).
- Chaque entrée : titre (≤ 60 car.), texte (citation sourcée ou réflexion), explication (60–520 car.), question de réflexion (fin `?`), action concrète (≥ 15 car.), lien interne `href` commençant et finissant par `/`.
- **Aucun inventé** : 13 citations verbatim, toutes sourcées (référence Franc
/ACEP à confronter avant publication) ; les 352 autres sont des **réflexions éditoriales inspirées de sources bouddhiques nommées**, signalées comme paraphrases non canoniques (voir `docs/encouragements-sources.md`). Toute entrée porte une source : le générateur bloque la publication sinon.
- **Calendrier réel** : le jour affiché = jour de l’année (jourCalendaire, 29 février → encouragement de la veille, 1er mars réaligne) ; `dateDuJour` dans le générateur ajoute `mois / moisLabel / dateLabel`.
- **Navigation** : `/encouragements/` (hub + composant client synchronisé au fuseau du visiteur), `/encouragements/mois/1..12/`, `/encouragements/theme/[slug]/` (42 thèmes répartis en 4 groupes : Vie quotidienne 17, Foi et pratique 4, Étude 10, Vivre ensemble 11), `/encouragements/[jour]/` (JSON-LD Article, partage, impressions).

### Rotation des 42 thèmes (ordre exact)
`espoir-courage, nam-myoho-renge-kyo, bouddheite, etudiants, difficultes-epreuves, gongyo, dix-mondes, maroc, transformation-interieure, foi-action, ichinen-sanzen, immigres, sagesse-discernement, etude, neuf-consciences, afrique-ouest-centre, compassion-bienveillance, perseverance, vie-nichiren, diversite-culturelle, responsabilite, karma-causalite, vie-presidents, jeunesse, paix-interieure, kosen-rufu, soka-gakkai-sgi, dialogue, relations-humaines, dignite-de-la-vie, famille, respect-soi-autres, etudes-reussite, travail-vocation, sante-bien-etre, solitude-lien-social, doute-questionnement, gratitude, joie, paix, contribution-societe, paix-mondiale`

Répartition (8–10 jours par thème, 9 d’entre eux à 8 j, 8 à 9 j, 4 à 10 j, etc. : voir sortie `build-encouragements.mjs`).

### Groupes éditoriaux des 42 thèmes
- **Vie quotidienne (17)** : espoir-courage, difficultes-epreuves, transformation-interieure, responsabilite, compassion-bienveillance, perseverance, dialogue, relations-humaines, dignite-de-la-vie, respect-soi-autres, famille, etudes-reussite, travail-vocation, sante-bien-etre, solitude-lien-social, doute-questionnement, gratitude, joie, paix, paix-interieure.
- **Foi et pratique (4)** : nam-myoho-renge-kyo, gongyo, foi-action, bouddheite.
- **Étude (10)** : etude, ichinen-sanzen, neuf-consciences, dix-mondes, karma-causalite, vie-nichiren, vie-presidents, soka-gakkai-sgi, sagesse-discernement, kosen-rufu.
- **Vivre ensemble (11)** : maroc, immigres, afrique-ouest-centre, diversite-culturelle, etudiants, jeunesse, contribution-societe, paix-mondiale.

### Les 30 premiers (base éditoriale existante, révisée)
| Jour | Type | Thème | Titre |
|---|---|---|---|
| 1 | citation | bouddheite | Ce que je cherche est déjà en moi |
| 2 | citation | espoir-courage | L’hiver ne dure pas toujours |
| 3 | citation | dignite-de-la-vie | Le Gohonzon n’est pas ailleurs |
| 4 | citation | compassion-bienveillance | Les trésors du cœur |
| 5 | citation | paix-mondiale | Un bonheur qui inclut les autres |
| 6 | citation | dignite-de-la-vie | La vie avant tout |
| 7 | citation | vie-nichiren | Une détermination tranquille |
| 8 | citation | dix-mondes | Maître de son esprit |
| 9 | citation | karma-causalite | Transformer le poison en remède |
| 10 | citation | foi-action | Le courage de prier pour autrui |
| 11 | citation | difficultes-epreuves | Le rugissement du lion |
| 12 | citation | contribution-societe | Une vie change le monde |
| 13 | réflexion | perseverance | Cinq minutes sincères |
| 14 | réflexion | doute-questionnement | Le doute est un chemin |
| 15 | réflexion | dialogue | Écouter sans préparer sa réponse |
| 16 | réflexion | gratitude | La gratitude élargit le regard |
| 17 | réflexion | solitude-lien-social | Jamais tout à fait seul |
| 18 | réflexion | respect-soi-autres | Ne pas comparer sa pratique |
| 19 | réflexion | sante-bien-etre | Les jours de fatigue |
| 20 | réflexion | etude | Étudier pour être transformé |
| 21 | réflexion | dialogue | Laisser l’autre avoir raison |
| 22 | réflexion | respect-soi-autres | La bienveillance envers soi |
| 23 | réflexion | foi-action | Une action imparfaite enseigne |
| 24 | réflexion | perseverance | La constance est un courage |
| 25 | réflexion | contribution-societe | Contribuer sans se sacrifier |
| 26 | réflexion | kosen-rufu | Accueillir avant d’expliquer |
| 27 | réflexion | vie-presidents | Un mentor ne pense pas à votre place |
| 28 | réflexion | relations-humaines | Le silence n’est pas un refus |
| 29 | réflexion | gongyo | Une réunion, un rappel |
| 30 | réflexion | espoir-courage | Le printemps se prépare |

---

## 4. Les 10 premiers articles prioritaires (livrable 5)

Création ou correspondance dans le dépôt, avec statut de rédaction :

| # | Article demandé | Fichier / URL | Statut |
|---|---|---|---|
| 1 | Bienvenue : une porte vers le bonheur et la paix | `src/content/foi/bienvenue-porte-bonheur-paix.md` → `/foi/bienvenue-porte-bonheur-paix/` | **Nouveau** (Nov 2026) |
| 2 | Nam-myoho-renge-kyo : la loi merveilleuse de la vie | `src/content/foi/nam-myoho-renge-kyo-loi-merveilleuse-de-la-vie.md` → `/foi/nam-myoho-renge-kyo-loi-merveilleuse-de-la-vie/` | **Nouveau** |
| 3 | Kosen-rufu : partager l’espoir et la paix | `src/content/foi/kosen-rufu-partager-espoir-paix.md` → `/foi/kosen-rufu-partager-espoir-paix/` | **Nouveau** |
| 4 | Le Gongyo : guide du débutant | `src/content/pratique/apprendre-le-gongyo.md` (existant, vérifié) | Existant, validé |
| 5 | Les Dix Tels : comprendre la réalité de la vie | `src/content/concepts/dix-tels/guide-complet.md` | Existant |
| 6 | Ichinen Sanzen : trois mille mondes dans un instant | `src/content/concepts/ichinen-sanzen/guide-debutants.md` | Existant |
| 7 | Les Neuf Consciences : la profondeur de la conscience | `src/content/concepts/neuf-consciences/guide-debutants.md` | Existant |
| 8 | Les Dix Mondes : les états de la vie | `src/content/concepts/dix-mondes/guide-complet.md` | Existant |
| 9 | Nichiren Daishonin : vie et message | `src/content/foi/vie-nichiren-daishonin.md` + `/nichiren/` (chronologie 14 étapes) | Existant |
| 10 | Nikko Shonin : fidélité et transmission | `src/content/transmission/nikko-shonin.md` → `/transmission/nikko-shonin/` | Existant |

**Articles #11 à #25 du backlog prioritaire — correspondance complète** :
11. `presidents/daisaku-ikeda.md` + `presidents/jiro-makiguchi.md` + `presidents/josei-toda.md` · 12. `sutra-du-lotus/presentation-generale.md` · 13. **Nouveau** `vivre-ensemble/etudiant-au-maroc.md` · 14. **Nouveau** `vivre-ensemble/immigre-au-maroc.md` · 15. **Nouveau** `foi/solitude-doute-espoir.md` · 16. **Nouveau** `pratique/traverser-une-epreuve.md` · 17. **Nouveau** `foi/developper-le-courage.md` · 18. **Nouveau** `foi/developper-la-sagesse.md` · 19. **Nouveau** `foi/developper-la-compassion.md` · 20. **Nouveau** `foi/contribuer-a-la-paix.md` · 21. **Nouveau** `foi/participer-a-kosen-rufu.md` · 22. `pratique/accompagner-un-nouveau-pratiquant.md` · 23. `pratique/preparer-une-reunion-de-discussion.md` · 24. `pratique/routine-durable.md` · 25. **Nouveau** `vivre-ensemble/trouver-une-activite.md`.

> Discipline appliquée aux articles créés : titre sans guillemets littéraux, description 70–160 caractères terminant une phrase, sources « Réflexion éditoriale de la rédaction » quand aucune référence n’est vérifiable, aucune promesse de résultat, aucun conseil médical/juridique non qualifié.

---

## 5. Architecture de contenu — fichiers nouveaux ou modifiés (livrable 8)

**Pages nouvelles** (ex-nihilo) :
- `/decouvrir/` — hub Découvrir avec parcours d’accueil 7 étapes en `HowTo` JSON-LD.
- `/vivre-ensemble/` — hub Vivre ensemble (capacités : accueil, étudiants, Afrique de l’Ouest/Centre, jeunes, activités, entraide, contact) + 3 guides (`etudiant-au-maroc`, `immigre-au-maroc`, `trouver-une-activite`).
- `/besoins/` — hub des 15 parcours par besoin.
- `/besoins/[slug]/` — page détail : entrée, étapes, lectures, actions, encouragements associés, « Autres parcours proches ».
- `/encouragements/` — hub 365 + stats + liens mois/thèmes.
- `/encouragements/mois/[mois]/` (12) — index par mois, accordéons (composant `EncouragementListe`).
- `/encouragements/theme/[slug]/` (42) — jours par thème + CTA d’approfondissement.
- `/encouragements/[jour]/` (365) — page dédiée (JSON-LD Article, favoris, impression).
- `/encouragements.json` — endpoint allégé pour le composant client.

**Composants** : `EncouragementListe.astro` (nouvel accordéon accessible `details/summary`), `EncouragementDuJour.astro` (calendrier-relatif client + squelette serveur).

**Pages modifiées** : `index.astro` (hero chaleureux, besoins, 4 portes, 7 étapes, encarts responsables/nouveau pratiquant) ; `Header/mainNav` via `src/lib/sections.ts` (8 → 4+2 entrées) ; `recherche.astro` (labels de section étendus) ; `rss.xml.ts` (titre par encouragement, « 365 ») ; `search-index.json.ts` (collection `vivre-ensemble` ajoutée, staticPages étendu, encouragences titrées par date) ; `scripts/validate-data.mjs` (365 stricts, jours 1–365 présents, titres uniques, 42 thèmes) ; `ressources/index.astro` (libellé 365).

**Visuels** : `public/images/hero-communaute.jpg` (nouveau) — illustration sobre et respectueuse, groupe diversifié autour d’une théière, arches marocaines, palette harmonisée à la charte.

---

## 6. Parcours d’accueil amélioré (livrable 6)

Source : `src/data/parcours-accueil.json`. Chaque étape = page, action, temps estimé, résultat attendu, encouragement adapté, question de réflexion.

| # | Étape | Page d’entrée | Temps | Résultat attendu | Encouragement |
|---|---|---|---|---|---|
| 1 | Je découvre | `/foi/bienvenue-porte-bonheur-paix/` | 8 min | Comprendre ce que propose le site, liberté conservée | Jour 43 |
| 2 | Je comprends Nam-myoho-renge-kyo | `/concepts/nam-myoho-renge-kyo/guide-pratique/` | 12 min | Expérience réelle, sans adhésion signée | Jour 44 |
| 3 | J’apprends le Gongyo | `/pratique/apprendre-le-gongyo/` | 15 min | Structure claire de la pratique matin/soir | Jour 48 |
| 4 | Je crée ma routine | `/pratique/routine-durable/` | 10 min + 3 min/jour | Rythme modeste tenable | Jour 60 |
| 5 | Je participe à une rencontre | `/pratique/preparer-une-reunion-de-discussion/` | 10 min lecture + rencontre | Observer sans obligation | Jour 26 |
| 6 | Je commence l’étude | `/etude/methode-etude/` | 20 min | Étude en trois lignes, praticable | Jour 56 |
| 7 | Je trouve ma place dans la communauté | `/vivre-ensemble/` | 15 min | Une contribution à sa mesure | Jour 153 |

Chaque page du détail affiche également le Top-CTA, les questions de réflexion, l’estimation et un lien vers le parcours complet neuf étapes (`/parcours/`).

---

## 7. Parcours par besoin (livrable 7)

Source : `src/data/besoins.json`. 15 parcours, chacun avec : question d’entrée, pour qui, durée, thème, page d’entrée, 4 étapes, lectures, actions, 5 encouragements associés, avertissements éventuels.

| # | Question | Groupe | Durée |
|---|---|---|---|
| 1 | Je traverse une période difficile | Soutien | 20 min + |
| 2 | Je me sens seul | Soutien | 15 min |
| 3 | Je doute | Soutien | 30 min |
| 4 | Je veux apprendre le Gongyo | Pratiquer | 10 min/jour × 2 sem. |
| 5 | Je veux approfondir | Étudier | 20 min/s × 1 trimestre |
| 6 | Je suis étudiant et je me sens perdu | Vivre ensemble | 25 min |
| 7 | Je viens d’arriver au Maroc | Vivre ensemble | 30 min |
| 8 | Je veux rencontrer d’autres membres | Vivre ensemble | 10 min |
| 9 | Je veux participer à une activité | Vivre ensemble | 15 min |
| 10 | Je suis responsable et je veux mieux accompagner | Responsables | 45 min |
| 11 | Je veux contribuer à la paix | Vivre ensemble | 20 min |
| 12 | Je veux comprendre les Dix Tels | Étudier | 25 min |
| 13 | Je veux comprendre Ichinen Sanzen | Étudier | 30 min |
| 14 | Je veux comprendre les Neuf Consciences | Étudier | 25 min |
| 15 | Je veux comprendre Nam-myoho-renge-kyo | Découvrir | 20 min |

Les parcours pointent systématiquement vers les encouragements par thème (`/encouragements/theme/[thème]/`) et vers les pages de fond. Chacun rappelle qu’il ne remplace ni un professionnel qualifié, ni les sources officielles de la SGI.

---

## 8. Contenus à réécrire (livrable 9)

**À enrichir (refonte partielle, tonalité)** :
- `/pratique/textes-du-gongyo/` : vérifier que l’intégralité du Gongyo n’est jamais reproduite ; signaler la traduction de travail ; renvoyer à l’édition officielle ACEP ; réécrire avec un cartouche « Sources et traductions ».
- `/presidents/*.md` (3 fiches) : préciser chaque date, distinguer témoignage/anecdote/doctrine, sourcer Ikeda avec les dates d’édition exactes, mentionner Haneda (Fondation Makiguchi).
- `/transmission/nikko-shonin.md` : revoir la notice historique avec deux sources documentées (WND, nichirenlibrary.org) et distinguer fait daté / tradition.
- `/etude/questions-reflexion-reunions.md` : transformer en 12 fiches courtes réutilisables en réunion.
- `/foi/erreurs-frequentes.md` : ajouter la section « Ne pas remplacer un professionnel », « Ne pas filtrer les mauvaises nouvelles en séance », « Ne pas confondre foi et perfection ».

**À relier systématiquement** depuis toutes les pages concept → `/encouragements/theme/.../` ; depuis tous les hubs → `/besoins/` ; depuis la page Contact → `/contact/` encart urgence (déjà présent, à dupliquer dans `/besoins/`).

**À écrire à court terme** (tour suivant) :
- `/ressources/fiche-conversation.md` — modèle de conversation difficile pour responsables.
- `/vivre-ensemble/valeurs-pratiques.md` — les 10 repères de respect à afficher en réunion.
- `/contact/avertissement/` — fusionner avec `/a-propos/avertissement/` (évite la duplication).

**Contenus à ne pas publier sans relecture humaine** : aucun témoignage local ; aucun chiffre d’activités ; aucun signalement d’urgence modifié ; aucune date de la vie de Nichiren recopiée sans confrontation à une édition canonique.

---

## 9. Fonctionnalités (livrable 10) — état et backlog

### Livrées (cette itération)
- **Encouragement du jour 365** synchronisé au calendrier du visiteur, avec repli SSR si JS off.
- **Méta allégé `/encouragements.json`** pour un chargement client rapide (SEO préservé : le HTML contient déjà le rendu serveur du jour `jourCalendaire(new Date())`).
- **Parcours par besoin** (`/besoins/` + 15 pages détaillées).
- **Recherche étendue** (nouveaux libellés de section, collection `vivre-ensemble`, critères besoins/découvrir).

### Prévues à court terme
| Fonctionnalité | Impact | Complexité | Priorité |
|---|---|---|---|
| Recherche par **besoin** (synonymes : « difficile », « seul », « doute »…) | Fort sur public cible | Moyenne | P1 |
| Recherche par **thème** et par **niveau** | Fort | Moyenne | P1 |
| **Checklist responsable** (nouveau guide dans /responsables/ ou /ressources/checklist-responsable/) | Fort pour mentors | Faible | P1 |
| **Checklist hebdomadaire** (le site a déjà `/pratique/checklist/` ; ajouter l’existant) | Moyen | Faible | P1 |
| **Calendrier des activités** (composant, vide pour l’instant) | Fort pour communauté | Moyenne | P2 |
| **Espace membre réel** (Supabase Auth déjà modélisé) | Fort | Élevée | P2 |
| **Newsletter par e-mail** (consentement double opt-in) | Moyen | Moyenne | P2 |
| **Journal de pratique amélioré** (export PDF) | Moyen | Moyenne | P2 |
| **Version imprimable des fiches** (CSS `@media print` soignée par page) | Moyen | Faible | P1 |
| **Multilingue complet EN** (contenu + interface ; déjà amorcé `/en/`) | Moyen | Élevée | P2 |
| **Audio** (encouragement quotidien enregistré) | Fort pour étudiants | Moyenne | P2 |
| **Favoris hors ligne** (le site fait déjà du localStorage ; étendre à besoins + encouragements) | Moyen | Faible | P1 |
| **Notifications opt-in** (PWA, manifest) | Faible pour l’instant | Moyenne | P3 |

---

## 10. Design chaleureux (livrable 11)

### Palette (conservée, nuancée pour l’accueil)
- Fond `#faf7f0` / alt `#f1ece1` ; bleu profond `#16324f` ; or `#c9a227` (accent) ; terracotta `#9c4a23` (lien vivant) ; or doux `#f3e8c8` (chips).
- Dégradé d’accueil `hero-warm` : or-doux → blanc cassé → alt.
- Nouveaux composants : `.welcome-band` (encart d’accueil, cœur iconographique), `.chip-list` (besoins), `.entry-card` (portes d’entrée avec top-line or), `.badge-activite`.

### Visuels
- `hero-communaute.jpg` : groupe diversifié (Afrique de l’Ouest/Centre + Maghreb), Moroccan arch, couleurs chaudes, thé partagé, aucun symbole religieux explicite, aucun texte.
- Règle : pas de photo de membres réels sans consentement explicite ; les illustrations vectorielles sont préférables tant que la galerie n’est pas mise en place avec modération.
- À venir : 6 cartes d’activité (étude, discussion, culture, entraide, jeunesse, repas) en illustration vectorielle, respectueuse et inclusive.

### Présentation
- Cartes éditoriales (fond blanc, bordure douce, ombre, survol or) — à conserver.
- Badges d’activités à distinguer clairement (année/type) plutôt que couleurs aléatoires.
- Typographie : `font-heading = Iowan Old Style/Palatino` (caractère éditorial) + `system-ui` corps.

---

## 11. Accessibilité (livrable 12)

### Déjà en place
- Skip-link, landmarks (`header/main/footer`), `:focus-visible` 3px or, contraste AA visé, thème sombre/clair, taille de texte 100/112/125 %.
- Composants interactifs natifs (`details/summary`) pour FAQ, listes d’encouragements, quiz ; `aria-current` nav ; labels de formulaire systématiques.
- Nouveau composant `EncouragementListe` : `details/summary` natif, badges textuels, aucun piège clavier.
- Images : `hero-communaute.jpg` = `alt` descriptif ; aucun texte informatif dans l’image.

### À corriger / renforcer
- **P1** : ajouter `aria-hidden="true"` sur les icônes décoratives restantes (certaines cartes utilisent des emoji sans `aria-hidden`).
- **P1** : vérifier tous les `details/summary` avec lecteur d’écran (NVDA/VoiceOver) — présence du `+/−` visuel uniquement ; améliorer avec `aria-expanded` si un style custom est ajouté plus tard.
- **P2** : contraste du `.chip-list a` en hover en mode sombre à réévaluer (or sur sombre `#d9b64a` sur `#101d2c` = OK mais vérifier ensemble).
- **P2** : ajouter un lien explicite « Retour au sommet » sur les pages longues (`/encouragements/`).
- **P2** : implémenter `@media print` spécifique pour les fiches et les encouragements (fond blanc, marges, URLs des références).
- **P3** : pa11y / axe automatisé en CI ; revue NVDA+VoiceOver trimestrielle.

---

## 12. SEO (livrable 13)

### Améliorés cette itération
- **573 pages** vérifiées (vs ~430 avant) — nouveaux hubs et 365 pages d’encouragement en p{/encouragements/[n]/}.
- **JSON-LD** : `CollectionPage` pour `/encouragements/`, `Article` pour chaque page d’encouragement (avec `articleSection`), `HowTo` pour `/decouvrir/`.
- **Canonical** propre dans BaseLayout (pas de double base) ; **sitemap** regénéré automatiquement ; **robots.txt** propre ; `rss.xml` avec titres réels ; `search-index.json` étendu (collection `vivre-ensemble`, nouvelles pages statiques, encouragements titrés date).
- **Titles ≤ 65 car., descriptions 70–160 car. complètes** imposés par `validate-data`.
- **Internal linking** systématique : chaque thème → page d’approfondissement ; chaque besoin → 5 encouragements ; chaque encouragement → thème + action + voisinages.
- **Performance** : le composant client charge seulement `encouragements.json` allégé, via `requestIdleCallback` ; SSR rendu prioritaire pour SEO.

### À faire (court terme)
- **P1** : ajouter `alternates` hreflang sur `/en/` (déclarées BaseLayout, à vérifier sur toutes les pages).
- **P1** : revoir tous les `title` en double dans `/concepts/*` (nommer la page et l’étape d’étude).
- **P2** : sitemap news (`<urlset>` + `<news>`) si un blog apparaît ; sinon confirmer qu’aucun flux type « actualités » n’est exposé.
- **P2** : enrichir 25 fiches avec `faq: mainEntity` JSON-LD (FAQPage) sur les pages Questions fréquentes (déjà improvisé sur `/decouvrir/` via FAQ accordéon — à étendre).
- **P3** : OpenGraph image dédiée par encouragement (carte partagée) — à générer en statique.

---

## 13. Plan d’action sur 90 jours (livrable 14)

**Phase A (jours 1–15) — stabilisation et validation éditoriale**
- J1–3 : relecture humaine des 365 encouragements — confronter les 13 citations verbatim à l’édition française officielle (ACEP) ou les reformuler ; signaler chaque traduction de travail.
- J3–5 : relecture de la charte, des mentions légales et de l’avertissement par une personne qualifiée (responsabilité éditoriale, juridique).
- J5–7 : contrôle WCAG 2.2 AA complet (contrastes, clavier, focus, lecteurs d’écran) sur 10 pages critiques + corrections.
- J7–10 : `npm run preflight` → `npm test` → `npm run check:output` sur environnement CI ; activer Dependabot + revue Lighthouse/pa11y.
- J10–15 : activer GitHub Pages ou activer Vercel preview ; publier `dist/` ; valider canonical/sitemap en prod.

**Phase B (jours 16–45) — consolidation communautaire**
- J16–20 : rédiger 20 témoignages modérés (avec consentement écrit ; droits de retrait) ; publier galerie `public/images/` vectorielle uniquement.
- J20–30 : mettre en place le processus de modération (contact GitHub Issues, délais de réponse, retrait sur demande).
- J30–40 : activer newsletter double opt-in ; définir prestataire e-mail ; RGPD (registre, consentement, désinscription).
- J40–45 : formation responsables (module 6 h) : accueil, écoute, orientation vers professionnels, confidentialité.

**Phase C (jours 46–75) — approfondissement et comparaisons**
- J46–60 : traduire 3 pages clés (decouvrir, encouragements, kosen-rufu) en français ↔ anglais ; hreflang vérifiés.
- J60–70 : écrire 10 fiches téléchargeables A4 (routine, gongyo débutant, difficulté, responsable, journal, checklist, FAQ, kosen-rufu, besoin, étudier).
- J70–75 : mettre en place `p11y/axe`, Lighthouse ≥ 90 perf/95 a11y, pression mobile.

**Phase D (jours 76–90) — lancement public et suivi**
- J76–80 : revue publique (5 lecteurs externes, 2 profils cibles : étudiant et immigré) → corriger.
- J80–85 : publication, annonce communautaire soft (WhatsApp/telegram privé, jamais public), suivi données (trafic GitHub Insights / Plausible sans cookie si configuré).
- J85–90 : rétrospective 30 j — erreurs, temps, étapes oubliées ; planifier cycle 2 (audio encouragement, FAQ responsable, PDF dialogue difficile).

Métrique de succès (à 90 j) : 80 % des visiteurs cibles trouvent un parcours pertinent en moins de 2 clics ; 100 % des 13 citations vérifiées ACEP ; 100 % des nouvelles pages (decouvrir, vivre-ensemble, besoins, encouragements) surtout ≥ axe WCAG AA ; zéro donnée personnelle publiée.

---

## 14. Checklist de validation avant publication (livrable 15)

- [ ] `npm test` (validate + build + check:output) passe sans erreur ni avertissement.
- [ ] 573 pages HTML contiennent lang=fr, title, meta description, skip-link.
- [ ] Aucune URL interne ne renvoie 404 (liées ou à vérifier par crawl).
- [ ] Sitemap soumis aux moteurs (Search Console / Bing) ; robots.txt autorise les pages souhaitées.
- [ ] Canonical correct sur chaque page ; pas de double `/base`.
- [ ] 13 citations confrontées à **l’édition française officielle ACEP** ou reformulées en réflexions signalées ; chaque « traduction de travail » marquée comme telle.
- [ ] Aucun témoignage, prénom, photo sans consentement de la personne (ou illustrations).
- [ ] Newsletter désactivée OU double opt-in fonctionnel avec désinscription.
- [ ] `activites/`, `villes/`, `groupes/`, `temoignages.json` restent vides tant que rien n’est confirmé.
- [ ] Urgences : 3114 (France), 15, 119, 3919 / Maroc : 141 (protection enfance), 15 (SAMU), 19 (police secours), 177 (gendarmerie) — renvoi explicite.
- [ ] Mentions légales à jour (statut du site, responsable de publication, contact) — juriste requis.
- [ ] Avertissement éditorial visible sur l’accueil, `/contact/`, `/decouvrir/`.
- [ ] Aucun chiffre d’activités, aucun nom de responsable public sans accord.
- [ ] Chaque page affiche clairement : « Pas une issue de secours ; la pratique ne remplace pas un soin » (sur besoins/difficultés).
- [ ] Aucune citation sans référence exacte (auteur, ouvrage, page/chapitre).
- [ ] Descriptions 70–160 car. complètes (validate-data bloque).
- [ ] Titles ≤ 65 car. sans guillemets littéraux.
- [ ] JSON-LD Article valide (schemas.org) ; HowTo valide ; CollectionPage valide.
- [ ] OpenGraph / Twitter Card : titre, description, image 1200×630 déclarés.
- [ ] Relecture humaine orthographe français, cohérence terminologique (Nichiren Daishonin, Nam-myoho-renge-kyo, Gohonzon…).
- [ ] Relecture 2 lecteurs externes représentatifs (étudiants, immigrés) — validation compréhension.
- [ ] Backup `dist/` + processus de rollback documenté.

---

## 15. Résumé exécutif en 10 lignes

1. Le site devient **un compagnon quotidien**, pas seulement une bibliothèque.
2. **Quatre portes** — Découvrir · Pratiquer · Étudier · Vivre ensemble.
3. **365 encouragements** calendaires, sourcés ou signalés, navigables par mois/thème.
4. **15 parcours par besoin** — commencez là où vous êtes, pas là où devrait être.
5. Un **parcours d’accueil en 7 étapes** avec durée et résultat attendu à chaque pas.
6. Étudiants et immigrés deviennent **publics cibles explicites** avec parcours et guides.
7. Aucune citation inventée ; les 352 entrées non verbatim sont inspirées de sources bouddhiques nommées et signalées comme paraphrases.
8. Design chaleureux : image d’illustration inclusive, chips de besoins, cartes sobre.
9. SEO, accessibilité, performance : 573 pages vérifiées, WCAG 2.2 AA visé.
10. Rien n’est publié sans consentement ; la pratique ne remplace **jamais** un accompagnement professionnel.
