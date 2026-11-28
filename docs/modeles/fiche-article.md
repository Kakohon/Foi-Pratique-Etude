# Modèle de fiche article

Copier ce modèle dans `src/content/<rubrique>/<slug>.md`.

```markdown
---
title: "Titre clair de la page"
description: "Résumé de 2 à 3 phrases, clair et engageant."
level: débutant   # débutant | intermédiaire | approfondissement
order: 1
updated: 2026-11-28
sources:
  - titre: "Ouvrage ou lettre"
    auteur: "Auteur"
    reference: "Édition, volume, page"
    url: "https://lien-officiel"
---

## Introduction / premier sous-titre

Contenu structuré, jargon expliqué, ton chaleureux.

## Section suivante

…

### Exemple concret

Une situation réelle illustrant le propos.

## Questions de réflexion

- Question 1 ?
- Question 2 ?

## Une action simple

Un geste concret à poser aujourd'hui.

## Pour aller plus loin

- [Lien interne](/rubrique/page/)
- [Autre lien](/ressources/…)

## Conseils pour les responsables

(Si pertinent) repères éthiques et pratiques pour l'accompagnement.
```

> La section « Sources et références » est rendue automatiquement depuis le frontmatter `sources`. Ne pas la dupliquer dans le corps.
