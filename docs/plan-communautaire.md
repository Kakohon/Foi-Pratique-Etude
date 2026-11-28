# Plan produit communautaire

## Architecture cible et état

Les parcours publics livrés sont regroupés sur `/communaute/`, `/communaute/diversite/`, `/activites/`, `/etudiants/`, `/jeunes/`, `/ressources-pratiques/`, `/entraide/`, `/espace-membre/` et `/admin/`. Les pages foi, pratique, étude, concepts, histoire et responsables restent publiques. Recherche, favoris et outils locaux existants restent disponibles. La liste ci-dessous est l'architecture cible : une entrée dans cette liste n'implique pas qu'une page ou fonction existe déjà.

- **Communauté au Maroc** : bienvenue, qui sommes-nous, diversité culturelle, étudiants ivoiriens, membres d'Afrique de l'Ouest et du Centre, villes et groupes actifs, participation, devenir membre, accompagnement, témoignages, galerie et FAQ.
- **Activités et agenda** : calendrier, discussion, étude, célébrations, jeunes, étudiants, culture, solidarité, en ligne, ville, groupe, inscriptions, historique et galerie avec consentement.
- **Espace membre** : création de compte, connexion, profil, inscriptions et activités, groupes, ressources et encouragements favoris, rappels, préférences, modification, export, suppression et consentements.
- **Vie au Maroc** : études, logement, transports, budget, santé, démarches, sécurité, culture, langues, stages, associations et liens officiels vérifiés, avec avertissement.
- **Entraide** : accueil, soutien étudiant, expériences, solidarité, bénévolat, projets, limites, confidentialité et urgences.
- **Responsables et administration** : accueil, animation, gestion d'activités, inscriptions, présence, modération, accès et audit.

Aucun événement, groupe, témoignage ou contact n'est inventé. Les fichiers JSON communautaires sont vides jusqu'à validation. Les fonctions privées et communications restent désactivées ; les données locales ne constituent pas des comptes.

## Maquettes textuelles

1. **Accueil** : navigation · accueil chaleureux et accès communauté/agenda · cartes étudiants/rencontres/entraide/jeunes · foi/pratique/étude · parcours · encouragement · FAQ et avertissement.
2. **Bienvenue au Maroc** : titre et accueil · valeurs · participation libre · groupes et accompagnement sous réserve de vérification · FAQ · témoignages et galerie soumis au consentement · liens contact et agenda.
3. **Étudiants ivoiriens** : accueil · défis d'adaptation, budget et logement · repères établissement/consulat · rencontres étudiantes confirmées · contact privé lorsqu'activé.
4. **Agenda** : filtres ville/type/date/langue/niveau · résultats accessibles · état vide · contact · cartes détaillées lorsque les activités sont confirmées.
5. **Devenir membre** : qui peut participer · contenu public sans compte · statut des comptes · confidentialité · FAQ · favoris locaux et contact.
6. **Espace membre cible** : connexion · profil et consentements · activités à venir et inscriptions · favoris · communications · export/suppression. Actuellement indisponible.
7. **Responsable cible** : authentification et périmètre · brouillons/validation · activités et participants nécessaires · présences · rappels consentis · audit. Actuellement indisponible.
8. **Annuaire cible** : authentification et autorisation · filtres ville/groupe/intérêt · fiches volontairement visibles · contact autorisé · signalement et retrait. Actuellement indisponible.

## Plan technique et critères de sortie

1. Conserver Astro statique pour le public ; vérifier accessibilité clavier, mobile et sous-chemin ; enrichir les données publiques seulement après validation éditoriale.
2. Avant collecte : identifier responsable, canal privé, finalités, durées, sous-traitants et obligations CNDP ; validation juridique et tests de sécurité.
3. Prévoir backend PostgreSQL/Supabase avec authentification e-mail, sessions sécurisées, RLS testée par rôle et groupe, migrations et séparation stricte public/privé. Ne jamais exposer de clé de service au navigateur. Politique de données sensibles et mineurs préalable.
4. Développer comptes et préférences, droits d'accès/export/suppression, consentements versionnés, rate limiting, sauvegardes chiffrées et restauration testée.
5. Ajouter événements, inscriptions atomiques et liste d'attente, publication validée et audit ; notifications transactionnelles uniquement avec préférences adaptées. WhatsApp par lien explicite ou intégration conforme, jamais d'envoi implicite.
6. N'ouvrir annuaire et partage qu'après modération humaine, signalement privé, contrôles d'accès et test de retrait de consentement ; double validation des actions sensibles.
7. Tests automatisés des permissions, abus et concurrence ; audit sécurité, axe et clavier, mobiles, sauvegardes, incident et restauration ; pilote limité, suivi puis déploiement progressif.

## 90 jours

- **Jours 1–30** : écouter les cinq publics, identifier les responsables et la gouvernance, inventorier les activités réelles, vérifier les ressources et contacts, valider confidentialité et accessibilité ; aucune collecte non encadrée.
- **Jours 31–60** : publier les premiers contenus vérifiés et un agenda confirmé ; tester le canal privé et les procédures de consentement ; construire un prototype privé à accès limité et tester les rôles.
- **Jours 61–90** : audit de sécurité et d'accessibilité, test d'incident et de restauration, pilote volontaire avec responsables formés, collecte de retours anonymisés puis décision de lancement ou report. Mesurer compréhension, parcours et satisfaction sans suivi intrusif.

## 30 idées d’activités — non programmées

1. Réunion de discussion ouverte
2. Étude des écrits de Nichiren
3. Gongyo commun
4. Introduction au daimoku
5. Découverte du Gongyo
6. Accueil des nouveaux arrivants
7. Café de rentrée étudiante
8. Entraide logement étudiant
9. Atelier budget étudiant
10. Orientation vers les services universitaires
11. Rencontre des jeunes
12. Lecture collective du Sutra du Lotus
13. Échange sur les Dix Tels
14. Découverte d’Ichinen Sanzen
15. Échange sur les Neuf Consciences
16. Histoire de Nichiren
17. Nikko Shonin et transmission
18. Dialogue sur les présidents de la SGI
19. Rencontre interculturelle
20. Partage de langues
21. Atelier artistique
22. Rencontre en ligne
23. Discussion multilingue
24. Initiative de solidarité locale
25. Collecte solidaire encadrée
26. Formation à l’écoute
27. Préparation d’une réunion
28. Coordination des groupes
29. Journée de célébration
30. Retour d’expérience après activité

## 50 idées de contenus — à produire et relire

1. Bienvenue au Maroc
2. Qui sommes-nous
3. Les valeurs du dialogue
4. Découvrir la communauté sans engagement
5. Première réunion : à quoi s’attendre
6. Arrivée étudiante : premiers repères
7. Trouver son établissement et ses services
8. Logement : questions à poser
9. Budget : établir ses priorités
10. Transports : vérifier les trajets
11. Santé : trouver un professionnel
12. Urgences : vers qui se tourner
13. Documents : protéger ses données
14. Consulat : comment trouver les coordonnées officielles
15. Les langues du quotidien
16. Culture et respect mutuel
17. Diversité des parcours
18. Soutien entre étudiants
19. Rompre l’isolement sans pression
20. Écouter avec bienveillance
21. Demander de l’aide librement
22. Les limites de l’entraide
23. Bénévolat responsable
24. Préparer un projet solidaire
25. Découvrir le Gongyo
26. Premiers pas dans le daimoku
27. Routine de pratique souple
28. Étudier à son rythme
29. Préparer une question d’étude
30. Les Dix Tels en introduction
31. Ichinen Sanzen en introduction
32. Les Neuf Consciences en introduction
33. Nam-myoho-renge-kyo : repères
34. Nichiren : repères biographiques
35. Nikko Shonin : transmission
36. Les trois présidents : contexte
37. Sources officielles et esprit critique
38. Comment trouver une activité
39. Comment accueillir un nouveau
40. Respecter un refus
41. Consentement aux photos
42. Confidentialité des témoignages
43. Signaler un contenu
44. Prévenir la discrimination
45. Réunions en ligne accessibles
46. Animer un dialogue inclusif
47. Préparer une rencontre culturelle
48. Études et stages : sources fiables
49. Encouragement sans promesse
50. Bilan collectif et retours volontaires
