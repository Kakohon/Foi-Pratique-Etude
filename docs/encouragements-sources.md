# Sources bouddhiques des encouragements quotidiens

Date : 30 novembre 2026. Ce document décrit la politique de citation des 365 encouragements quotidiens (`src/data/encouragements.json`, généré par `scripts/build-encouragements.mjs` à partir de `encouragements-base.json`, `encouragements-parts/*.psv` et `sources-bouddhiques.json`).

## Principes

1. **Aucune citation n’est inventée.** Une entrée est soit :
   - une **citation verbatim** (13 jours), courte, vérifiée auprès d’un texte publié, avec référence précise ;
   - une **réflexion éditoriale inspirée** d’une source bouddhique nommée (352 jours), signalée comme paraphrase, jamais présentée comme citation canonique.
2. **Toute entrée porte une source.** Aucun encouragement n’est anonyme ni « hors tradition ».
3. **Traductions de travail signalées.** Les textes Nichiren et Sutra du Lotus sont présentés en traduction de travail du site, à confronter à l’édition française officielle *Les Écrits de Nichiren Daishonin* (ACEP / Publications SGI) avant toute publication extérieure.
4. **Auteur nommé même sans page.** Pour les réflexions inspirées, la référence n’inclut pas de page inventée ; elle indique l’ouvrage et le passage concerné en termes généraux.

## Les 14 sources mobilisées

| Source | Auteur / tradition | Emploi |
|---|---|---|
| *L'atteinte de la bouddhéité en cette existence* | Nichiren Daishonin | Thèmes bouddhéité, éveil, pratiques |
| *L'hiver se transforme toujours en printemps* (lettre à la nonne Myōichi, mai 1275) | Nichiren Daishonin | Espoir, épreuve, famille, solitude |
| *L'ouverture des yeux* (The Opening of the Eyes) | Nichiren Daishonin | Vie de Nichiren, karma, causalité |
| *Le Daimoku du Sutra du Lotus* | Nichiren Daishonin | Nam-myoho-renge-kyo |
| *La véritable nature du Gohonzon* | Nichiren Daishonin | Dignité, gohonzon |
| *Les trois sortes de trésors* | Nichiren Daishonin | Compassion, gratitude, respect |
| *Le don du riz* | Nichiren Daishonin | Vie, santé, dignité |
| *Lettre à Gijo-bo* (WND vol. 1, p. 390) | Nichiren Daishonin | Sagesse, discernement |
| *Lettre de Sado* (août 1272) | Nichiren Daishonin | Difficultés, épreuves |
| *Réponse à Kyo'o* (WND vol. 1, p. 412) | Nichiren Daishonin | Persévérance |
| *Traité sur l'établissement de l'enseignement correct pour la pacification du pays* (Risshō Ankoku Ron) | Nichiren Daishonin | Foi et action, kosen-rufu |
| Sutra du Lotus, chap. 2 (Moyens / Loi difficile à comprendre), 5 (Parabole des plantes), 16 (Durée de vie du Tathāgata) | Sutra du Lotus | Gongyo, compassion, paix intérieure, doute |
| *Mohe zhiguan* (Grand Cessation et Contemplation), école Tiantai | Zhiyi | Dix Mondes, Ichinen Sanzen |
| *Cheng wei shi lun* (Traité sur la formation des impressions de conscience) | Xuanzang, école Yogacara | Neuf Consciences |
| *La création de valeur* (Kachiron, 1916) | Tsunesaburō Makiguchi | Responsabilité, études, travail, société |
| *Une géographie de la vie humaine* (A Geography of Human Life) | Tsunesaburō Makiguchi | Relations humaines, Maroc, étudiants, immigrés |
| *La révolution humaine* (The Human Revolution) | Daisaku Ikeda | Transformation intérieure, présidents |
| *Un nouvel humanisme* (A New Humanism) | Daisaku Ikeda | Jeunesse, étudiants, diversité |
| Propositions de paix annuelles (1983-) | Daisaku Ikeda | Dialogue, paix, kosen-rufu |
| Déclaration pour l’abolition des armes nucléaires, stade de Yokohama, 8 septembre 1957 | Josei Toda | Afrique de l’Ouest et du Centre, respect, paix mondiale |

## Les 13 citations verbatim (vérifiées, à confronter ACEP)

| Jour | Auteur | Œuvre | Référence |
|---|---|---|---|
| 1 | Nichiren Daishonin | L'atteinte de la bouddhéité en cette existence | WND vol. 1, p. 3 |
| 2 | Nichiren Daishonin | L'hiver se transforme toujours en printemps | WND vol. 1, p. 535-537 |
| 3 | Nichiren Daishonin | La véritable nature du Gohonzon | WND vol. 1, p. 831-834 |
| 4 | Nichiren Daishonin | Les trois sortes de trésors | WND vol. 1, p. 851 |
| 5 | Nichiren Daishonin | Le bonheur en ce monde (Happiness in This World) | WND vol. 1, p. 681 |
| 6 | Nichiren Daishonin | Le don du riz | WND vol. 1, p. 1125 |
| 7 | Nichiren Daishonin | L'ouverture des yeux (The Opening of the Eyes) | WND vol. 1, p. 280 |
| 8 | Nichiren Daishonin | Lettre à Gijo-bo | WND vol. 1, p. 390 |
| 9 | Nichiren Daishonin, citant Nāgārjuna | Le Daimoku du Sutra du Lotus | WND vol. 1, p. 146 |
| 10 | Nichiren Daishonin | Traité pour la pacification du pays (Risshō Ankoku Ron) | WND vol. 1, p. 24 |
| 11 | Nichiren Daishonin | Réponse à Kyo'o | WND vol. 1, p. 412 |
| 12 | Daisaku Ikeda | La révolution humaine (The Human Revolution), avant-propos | The Human Revolution, foreword |
| 252 | Josei Toda | Déclaration pour l’abolition des armes nucléaires, 8 septembre 1957 | SGI-USA, Ikeda Hall — Quotes (exhibits.sgi-usa.org/fncc/ikeda-hall/quotes) |

## Les 352 réflexions inspirées

Chaque jour 1 à 365 sans citation verbatim porte le champ `source` suivant une carte thème → source définie dans `src/data/sources-bouddhiques.json`. L’affichage côté site n’utilise **pas** de guillemets et précise :

> Inspirée de [auteur] — [ouvrage]. Paraphrase éditoriale, pas une citation textuelle. [référence]

La note `note` de chaque entrée rappelle la même mention. Le composant `EncouragementListe`, la page `/encouragements/[jour]/` et le composant `EncouragementDuJour` affichent cette mention explicitement.

## Ce qui reste à faire avant publication publique

- [ ] Confronter les 13 citations à l’édition française officielle *Les Écrits de Nichiren Daishonin* (ACEP) ou raccourcir les citations douteuses.
- [ ] Relecture humaine par une personne compétente (francophone, diplômée ou praticienne expérimentée).
- [ ] Pour Zhiyi et Xuanzang : vérifier la formulation du nom du texte selon l’édition disponible en français (ACEP, CNRS éditions, etc.).
- [ ] Valider juridiquement les références aux publications SGI (titres, années, droits).
- [ ] Aucun autre mot du corpus Nichiren/SGI ne doit être reproduit sans vérification explicite.
