# Suivi de l'audit du 28 novembre 2026

Ce document suit les corrections demandées par l'audit externe (commit `542f85c`). Il indique ce qui est fait et vérifié, ce qui reste à faire, et par qui.

Légende : ✅ fait et vérifié — 🟡 partiel — ⬜ à faire.

## Priorité 1 — avant diffusion publique

| Point | État | Détail |
|---|---|---|
| Liens, CSS et canonical doublés sous un sous-chemin | ✅ | `scripts/apply-base.mjs` supprimé ; plugin `remarkBase()` pour les liens Markdown ; `withBase()` pour les composants ; canonical calculé depuis `Astro.url.pathname` ; `aria-current` comparé base retirée. Vérifié par `SITE_URL=… BASE_PATH=/Foi-Pratique-Etude npm run build` : aucune occurrence de `/Foi-Pratique-Etude/Foi-Pratique-Etude/`. |
| Contact et newsletter factices | ✅ | Adresse `.example` supprimée. Contact : message composé + issues GitHub. Newsletter : masquée tant que `PUBLIC_FORM_ENDPOINT` est vide. Flux RSS `/rss.xml` comme alternative. |
| Dates de mise à jour fausses | ✅ | Champ `updated` retiré des 77 fiches ; aucune date n'est affichée s'il est absent ; `dateModified` JSON-LD conditionnel. |
| Promesses publiques en avance | ✅ | Champ `review: {status, by, date}` ; badge « En cours de relecture » par défaut ; « Citation vérifiée » → « Citation sourcée » ; page « Qui l'a créé » reformulée. |
| Mentions légales vides | 🟡 | Page réécrite et honnête (éditeur = projet communautaire, hébergement GitHub Pages). **Reste : validation par un juriste et identification nominative du responsable de publication.** |
| Concepts introuvables par la recherche | ✅ | `search-index.json.ts` indexe 10 collections + glossaire (50), FAQ (16), encouragements (30) : 188 entrées. |
| Sources « à vérifier » visibles | ✅ | Toutes complétées ou retirées ; `validate-data.mjs` refuse « à vérifier / à compléter / à valider ». |
| Aucun numéro d'urgence | ✅ | 3114, 15 / 112, 119, 3919 sur la page contact, le pied de page et la page « Quand orienter vers un professionnel ». **À revérifier avant publication (sources officielles).** |

## Priorité 2 — sous 30 jours

| Point | État | Détail |
|---|---|---|
| Titres et descriptions SEO | ✅ | 5 titres sans guillemets ; descriptions toutes ≤ 160 caractères, ≥ 70, et phrase complète (contrôle automatique des descriptions tronquées). |
| Concepts isolés | ✅ | Précédent / suivant (`makePaths('concepts')`), liens croisés entre les 5 guides, renvois depuis les articles Foi, le glossaire et le parcours. |
| Accueil trop équilibré | ✅ | Un bouton principal (« Commencer le parcours en 9 étapes »), deux secondaires ; les 9 étapes sont cliquables ; variables inutilisées retirées. |
| Menu à 7 entrées sans le parcours | ✅ | Menu à 6 entrées : Découvrir, Pratiquer, Étudier, Comprendre, Responsables, Ressources. « À propos » passe en pied de page. |
| Accessibilité | 🟡 | `color-scheme`, `aria-live` sur le quiz avec indicateur texte, indicateurs or à ≥ 3:1 (`--gold-strong`), `autofocus` retiré, styles à 320 px. **Reste : pa11y ou axe en CI.** |
| SEO technique | ✅ | `/en/`, favoris, recherche, newsletter et les URL redirigées sont exclus du sitemap ; `noindex` sur ces pages ; `hreflang` fr/en réciproque ; titre d'accueil « guide francophone indépendant ». |
| Trou sur la transmission | ✅ | Rubrique `/transmission/` : Nikko Shonin, les écoles après Nichiren, la séparation de 1991. Chaque page porte `review.status: en-relecture` et des sources datées. **Relecture humaine obligatoire avant diffusion.** |
| Citations en traduction de travail | ⬜ | Les 12 citations sourcées parmi les 365 encouragements doivent être confrontées à l'édition française officielle (ACEP), ou citées plus court. Les 353 réflexions originales sont signalées comme réflexions éditoriales dans les données (`source: null` + `note`). Travail éditorial, non automatisable. |

## Priorité 3 — sous 90 jours

| Point | État | Détail |
|---|---|---|
| Newsletter réelle | 🟡 | Flux RSS livré. Service d'e-mailing (double consentement, désinscription) à brancher. |
| Fiches « imprimables » | 🟡 | Impression directe via `@media print` ; pas encore de PDF A4 téléchargeables dans `public/pdf/`. |
| Concepts difficiles à réviser | 🟡 | Quiz global et liens croisés ; quiz par concept et infobulles de glossaire à ajouter. |
| Qualité non surveillée | 🟡 | `npm test` = validate + build + check:output, dont le nouveau contrôle des descriptions. **Reste : lychee, `astro check`, Lighthouse CI, Dependabot.** |
| Aucune mesure d'usage | ✅ | Aucun script par défaut ; `PUBLIC_ANALYTICS_URL` / `PUBLIC_ANALYTICS_DOMAIN` (Plausible, GoatCounter) documentés dans `.env.example` et la confidentialité. |
| Anglais en coquille | ✅ | `/en/` en `noindex`, hors sitemap, `hreflang` réciproque, lien clair vers la version française complète. |

## Notes de méthode

- Les fusions d'URL (Dix états de vie → guide des Dix Mondes ; présentation du Sutra → présentation générale ; prière matin et soir → routine durable) conservent une page de redirection `noindex` avec canonical vers la page de référence.
- `npm run validate` refuse désormais : mentions « à vérifier / à compléter », guillemets dans les titres, descriptions hors bornes ou tronquées, `review: relu` sans relecteur identifié.
- `ArticleLayout.astro` ne référence plus de collection inexistante : la collection `transmission` existe et est typée.

## Déploiement

| Point | État | Détail |
|---|---|---|
| Build Vercel | ✅ | `vercel.json` fourni (framework astro, `npm ci`, `dist`, `BASE_PATH=/`, en-têtes de cache et de sécurité). L'URL canonique est détectée automatiquement via `VERCEL_PROJECT_PRODUCTION_URL`. |
| `SITE_URL` mal saisi | ✅ | Cause du `! site: Invalid url` : une origine sans `https://`. Elle est désormais normalisée ; une valeur inutilisable est ignorée avec un avertissement, le build ne casse plus. |
| Diagnostic en cas d'échec | ✅ | `npm run preflight` (sans dépendance) affiche environnement, variables, URL résolue, validité des JSON et présence des dépendances. |
| Déploiement GitHub Pages | ⬜ | Échoue sur `configure-pages` : **Pages n'est pas activé** sur le dépôt. À faire dans *Settings → Pages → Source : GitHub Actions*. Sans droits d'administration sur le dépôt, cette étape ne peut pas être automatisée. |

## Volet communautaire privé — état actuel

Les indications historiques ci-dessus concernant formulaire, newsletter, analytics et agenda public sont supplantées par cette section : les formulaires et le suivi tiers sont désactivés, l'agenda public ne rend aucune donnée et les fichiers communautaires statiques doivent rester vides. Un socle SQL RLS et des tests SQL isolés ont été ajoutés mais **ne sont ni déployés ni exécutés ici**. Aucun compte, invitation, validation opérationnelle ni suppression complète ne fonctionne. Durée de conservation, région et obligations CNDP sont à valider par un juriste avant collecte. Voir `docs/communaute.md` et `docs/lancement-finalisation.md`. Contrôles de fuite statique limités aux tableaux interdits et marqueurs de test ; audit manuel indispensable.
