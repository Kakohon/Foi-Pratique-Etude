# Maquettes textuelles des pages clés

Wireframes textuels (structure, pas pixels). La version réelle est dans `src/pages/`.

## 1. Accueil (`/`)
```
[En-tête fixe : Logo | Foi Pratique Étude Responsables Ressources À propos | 🔍 Aa 🌙 EN]
[HÉRO]
  H1 : Une porte d'entrée vers la foi, la pratique et l'étude
  Lead : ressource chaleureuse et sourcée… chacun avance à son rythme.
  [Découvrir] [Apprendre le Gongyo] [Encouragement du jour] [Ressources responsables]
  [Illustration lotus / lumière]
[3 ENTRÉES] carte Foi · carte Pratique · carte Étude (icône + titre + desc + lien)
[PAR OÙ COMMENCER ?] 5 étapes numérotées (Découvrir → Comprendre → Gongyo → Pratique → Communauté)
[2 ENCARTS] Nouveau pratiquant ? | Responsable ?
[ENCOURAGEMENT DU JOUR] citation/réflexion + source + explication + à méditer + action + lien
[À LIRE CETTE SEMAINE] 3 cartes livres débutant
[QUESTIONS FRÉQUENTES] 4 accordéons + lien FAQ
[SOURCES & AVERTISSEMENT] encart rappel non officiel + liens
[Pied de page : rubriques | ressources | à propos | licence | rappel]
```

## 2. Article (`/foi/gohonzon/`)
```
[Fil d'Ariane : Accueil › Foi › Le Gohonzon]
H1 + résumé (lead)
[Méta : badge niveau · temps de lecture · date · ★ favoris · Imprimer/PDF]
[Corps prose : sous-titres, citation encadrée, exemple, listes]
  ## Questions de réflexion
  ## Une action simple
  ## Pour aller plus loin (liens)
  ## Conseils pour les responsables
[SOURCES ET RÉFÉRENCES] liste sourcée (liens officiels)
[ENCART RAPPEL] non officiel + ne remplace pas soins/accompagnement
[PRÉCÉDENT / SUIVANT]
[Pied de page]
```

## 3. Parcours débutant (`/parcours/`)
```
[Fil d'Ariane] H1 + lead (9 étapes, à votre rythme)
[Grille de 9 cartes numérotées : Découvrir → NMRY → Gongyo → Pratique → Réunion → Sutra → Communauté → Nichiren → Contribution]
Chaque carte : badge débutant + titre + résumé + lien
[Encart : commencer petit, sans performance]
```

## 4. Page Gongyo (`/pratique/apprendre-le-gongyo/`)
```
[Fil d'Ariane] H1 + lead
[Méta]
[Corps : ce qu'est le Gongyo (4 temps)]
[ENCART DROITS] liturgie protégée non reproduite → livret officiel SGI/ACEP
[5 étapes d'apprentissage : Écouter → Daimoku → Extraits → Prières → Assembler]
[Combien de temps ?] [Exemple] [Questions] [Action] [Pour aller plus loin]
[Conseils responsables] [Sources] [Rappel]
```

## 5. Fiche président (`/presidents/josei-toda/`)
```
[Fil d'Ariane : Accueil › Présidents › Josei Toda]
H1 (nom + dates) + lead
[Méta]
[Sections : Enfance/formation · Rencontre · Contexte · Combats/épreuves · Idées · Réalisations · Héritage · Citations vérifiées · Leçons pratiquant · Leçons responsable]
[Questions] [Action] [Pour aller plus loin] [Sources officielles] [Rappel]
```

## 6. Page responsable (`/responsables/role-etat-esprit/`)
```
[Fil d'Ariane] H1 + lead
[Méta]
[Corps : servir pas diriger · état d'esprit · ce que n'est pas le responsable · shitei]
[Exemple] [Questions] [Action] [Pour aller plus loin : écoute, soutenir sans imposer, éthique, équilibre]
[Conseils responsables] [Sources] [Rappel éthique]
```

## 7. Recherche (`/recherche/`)
```
[Fil d'Ariane] H1 + lead
[Champ de recherche plein largeur avec icône]
[Compteur de résultats (live)]
[Liste de résultats : section · titre surligné · description surlignée]
[État vide : suggestion de mots]
```

## 8. Contact (`/contact/`)
```
[Fil d'Ariane] H1 + lead (non officiel, orientation)
[Formulaire : nom · e-mail · sujet (select) · message · case consentement · Envoyer]
[Note : le formulaire de contact compose un message et renvoie vers les issues GitHub ; la newsletter est masquée sans endpoint configuré]
[Statut d'envoi (live)]
[Encart : trouver un groupe via SGI officielle]
[Encart important : pas de données sensibles ; urgence → professionnels]
```
