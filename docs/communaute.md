# Communauté privée : phase 1 en préparation

## État et décisions

Le site reste statique ; aucun compte, formulaire, invitation, validation opérationnelle, accès privé ni suppression de compte n'est disponible. L'agenda ne rend plus de données publiques. Les fichiers communautaires statiques restent vides. L'authentification par lien magique **et** invitation a été choisie, avec validation manuelle ; une petite équipe (un ou deux administrateurs et quelques responsables) est envisagée. WhatsApp doit rester un lien ouvert volontairement, jamais un envoi automatique. Les formats envisagés sont discussion, Gongyo collectif, étude, événement et accueil. Aucune date d'ouverture n'est promise.

La durée de conservation et la région d'hébergement n'ont pas été indiquées. Il faut les fixer avant toute collecte, puis faire valider par un juriste la loi 09-08, les formalités CNDP, le fondement juridique et les transferts. Les informations de compte dans ce contexte peuvent révéler l'appartenance religieuse. Ne jamais activer de service avant validation et notice publique exacte.

## Modèle en préparation

La migration `supabase/migrations/202611280001_private_foundation.sql` est un **socle non déployé et non prêt à la production**. `community_profiles` contient uniquement pseudonyme/prénom, ville, langues, canal préféré, version et date de consentement, identifiant de compte et date de création. Supabase Auth traite aussi l'adresse e-mail et les métadonnées nécessaires à la connexion ; le fournisseur d'e-mail est un sous-traitant éventuel. Aucune religion, origine, statut de séjour ou pièce d'identité. Les rôles (`member`, `leader`, `admin`) et l'audit sont dans un schéma privé. Absence de rôle = en attente. L'audit de validation contient les identifiants de l'acteur et du sujet, l'action et la date : c'est aussi une donnée personnelle. Les rôles n'ont pas encore de périmètre de groupe.

RLS activée sur les trois tables ; un utilisateur authentifié ne lit ou modifie que son propre profil. Les colonnes de consentement ne sont pas modifiables par le client. Aucun membre ni responsable ne peut consulter les autres profils par ce socle ; validation par fonction réservée au responsable ou administrateur, sans possibilité d'octroyer un rôle privilégié. La suppression en cascade des lignes est prévue lors de la suppression de l'utilisateur Auth, mais **la suppression du compte Auth, des sessions et des sauvegardes n'est pas implémentée**. Aucun annuaire, accès agenda ou lecture de demandes n'est implémenté.

## Flux cible non implémenté

Invitation unique, aléatoire, expirante et usage limité, remise par un responsable ; demande minimale et consentement spécifique préalable ; authentification par lien magique, sans divulgation de l'existence des comptes ; profil en attente ; validation humaine ; espace privé et modification ; accès/export et suppression effective incluant Auth, données dérivées et cycle des sauvegardes. Le retrait du consentement doit être aussi simple que son octroi. Le choix de stockage et de consommation des invitations, la protection contre les abus et l'attribution initiale des administrateurs nécessitent encore une conception et une revue de sécurité. Aucun flux ne doit demander de données sensibles en texte libre.

## Tests et limites

`supabase/tests/private_foundation.sql` utilise des identifiants et adresses manifestement fictifs ; à exécuter uniquement dans une base Supabase locale isolée après migration (`psql "$TEST_DATABASE_URL" -v ON_ERROR_STOP=1 -f supabase/tests/private_foundation.sql`). Le fichier est transactionnel et annule ses données. Ces tests ne sont pas exécutés par `npm test` et n'ont pas été exécutés dans cet environnement. Ajouter des tests de concurrence, expiration d'invitation, validation, suppression, audit, rôles, révocation et parcours complets avant livraison. Les contrôles `check:output` interdisent des tableaux publics non vides et recherchent certains marqueurs fictifs ; ils ne détectent pas toutes les données personnelles ni toutes les fuites possibles. Ne jamais mettre de données de membres dans Git, les assets, la recherche ou le RSS.

## Checklist avant activation

- [ ] Valider durées, région, responsable de traitement, sous-traitants, hébergement et formalités auprès d'un juriste ; publier les notices et moyens effectifs d'exercice des droits.
- [ ] Implémenter invitation et lien magique, anti-spam serveur et limitation de débit, validation responsable, profil, révocation, export et suppression complète ; séparer et enregistrer les consentements nécessaires.
- [ ] Définir rôles et périmètres, bootstrap contrôlé et double validation des actions sensibles ; tests RLS, audit et tests de pénétration indépendants.
- [ ] Garantir que comptes en attente ne voient aucune donnée communautaire ; empêcher les fuites par cache, indexation, RSS et build statique.
- [ ] Tester sauvegardes, purge, restauration, incidence des suppressions, accès, incident et intégration e-mail ; tests clavier, lecteur d'écran, 320 px, 3G et budget de poids.
- [ ] Tester les parcours réels en environnement isolé ; aucune donnée réelle en test. Obtenir une revue humaine avant déploiement.

Phases suivantes : agenda privé, réponses et export ICS ; outils responsables ; ressources et annuaire facultatif. Une pull request par phase nécessite des sessions/branches distinctes ; ne pas fusionner sans relecture.
