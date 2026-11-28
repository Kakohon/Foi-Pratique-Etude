# Contribuer à Foi, Pratique et Étude

Merci de votre intérêt ! Ce projet est communautaire, indépendant et non officiel. Toute contribution est relue selon la [charte éditoriale](docs/charte-editoriale.md) et la [checklist de validation](docs/checklist-validation.md).

## Principes non négociables

1. **Ne jamais inventer** de citation, date, biographie, doctrine ou traduction.
2. **Sourcer** toute citation ou doctrine (auteur, ouvrage, page ou lien officiel).
3. **Distinguer** textes canoniques, écrits de Nichiren, publications SGI, témoignages et réflexions éditoriales.
4. **Aucune promesse** de résultat médical, financier ou magique.
5. **Ton** chaleureux, clair, respectueux, non prosélyte.
6. **Rappeler** que la pratique ne remplace ni les soins ni l'accompagnement professionnel.

## Proposer un article

1. Créer un fichier Markdown dans `src/content/<rubrique>/` en suivant `docs/modeles/fiche-article.md`.
2. Renseigner le frontmatter (`title`, `description`, `level`, `order`, `sources`).
3. Inclure : sections, exemple concret, questions de réflexion, action simple, « Pour aller plus loin », « Conseils pour les responsables » si pertinent.
4. Lancer `npm run validate` et `npm run build`.
5. Ouvrir une pull request décrivant le contenu et ses sources.

## Proposer une citation ou une correction

- Vérifier la source dans une édition officielle (nichirenlibrary.org, ACEP, sokaglobal.org, daisakuikeda.org).
- Indiquer la référence exacte (ouvrage, volume, page) et le lien.
- Si la citation n'est pas vérifiable, proposer une **réflexion éditoriale** clairement signalée.
- Ouvrir une issue ou une pull request avec la preuve de la source.

## Proposer une correction technique

1. Forker / créer une branche depuis la branche de travail.
2. Modifier, tester (`npm test`), vérifier l'accessibilité.
3. Ouvrir une pull request claire.

## Relecture

Toute contribution est relue avant publication : exactitude des sources, ton, absence de promesse, accessibilité, droits d'auteur. Les personnes compétentes et les responsables sont invités à signaler les erreurs via les issues GitHub ou le formulaire de contact.

## Code de conduite

En contribuant, vous acceptez le [code de conduite](CODE_OF_CONDUCT.md).
