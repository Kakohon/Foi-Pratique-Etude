# Modèle de fiche encouragement

Entrée à ajouter dans `src/data/encouragements.json`. Deux types : `citation` (vérifiée) ou `reflexion` (éditoriale).

## Citation vérifiée
```json
{
  "id": 31,
  "type": "citation",
  "citation": "Texte exact de la citation (traduction de travail si besoin).",
  "auteur": "Nichiren Daishonin",
  "source": {
    "ouvrage": "Titre de la lettre / traité",
    "reference": "The Writings of Nichiren Daishonin, vol. X, p. Y",
    "url": "https://www.nichirenlibrary.org/en/wnd-1/Content/N"
  },
  "note": "Traduction de travail à partir de l'édition anglaise ; traduction officielle : ACEP.",
  "explication": "Explication accessible en 2-3 phrases.",
  "question": "Une question de réflexion.",
  "action": "Une action concrète du jour.",
  "lien": { "href": "/foi/page/", "label": "Page d'approfondissement" }
}
```

## Réflexion éditoriale (si citation non vérifiable)
```json
{
  "id": 32,
  "type": "reflexion",
  "citation": "Formulation originale de la rédaction.",
  "auteur": "Rédaction Foi, Pratique et Étude",
  "source": null,
  "note": "Réflexion éditoriale originale — ne constitue pas une citation canonique.",
  "explication": "…",
  "question": "…",
  "action": "…",
  "lien": { "href": "/pratique/page/", "label": "…" }
}
```

> Règle d'or : ne jamais inventer de citation. Si la source n'est pas vérifiable, utiliser le type `reflexion`.
