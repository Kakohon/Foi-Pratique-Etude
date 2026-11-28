# Finalisation et lancement progressif

Document de travail : aucun élément ci-dessous n'est considéré comme validé sans preuve datée et responsable identifié. Les cases sont volontairement non cochées. Un lancement éditorial n'autorise pas la collecte ni l'activation des fonctions privées. Le site est indépendant et non officiel.

## 1. Checklist générale de lancement

- [ ] Désigner un éditeur, un responsable de publication, un responsable des données et leurs remplaçants ; obtenir les validations légales nécessaires au Maroc.
- [ ] Identifier l'hébergement réel, les sous-traitants, les transferts éventuels et les formalités CNDP applicables avec un conseil compétent.
- [ ] Relire et approuver les contenus diffusés ; ne publier ni données personnelles, ni activité ou contact non confirmé.
- [ ] Valider les politiques, les mentions légales et, si nécessaire, les conditions d'utilisation ; publier les versions approuvées et accessibles.
- [ ] Mettre en place un canal privé pour questions personnelles, droits et signalements, uniquement après validation ; attribuer une permanence et un délai raisonnable annoncé. D'ici là, issues publiques pour corrections générales sans données personnelles uniquement.
- [ ] Exécuter les checklists techniques, sécurité, accessibilité, SEO et mobile ci-dessous sur la version candidate et le déploiement cible.
- [ ] Vérifier que comptes, inscriptions, annuaire, notifications et outils responsables restent désactivés ; agenda vide tant que rien n'est confirmé.
- [ ] Tester sauvegarde et restauration, déterminer version de retour arrière, responsable et procédure d'incident.
- [ ] Réunir les preuves, accepter explicitement les risques résiduels et obtenir la décision go/no-go de l'éditeur, du responsable technique et du responsable données. Tout point bloquant non résolu implique un report.

## 2. Validation des politiques

Pour chacune : responsable, version/date, périmètre, procédure d'application et de recours, validation juridique et opérationnelle, emplacement public accessible ; relecture en français et traductions utiles relues par une personne compétente.

- [ ] Confidentialité : responsable, finalités, bases légales, catégories, destinataires/sous-traitants, transferts, durées, droits et canal privé effectif.
- [ ] Consentement : finalités séparées, choix libre et révocable, preuve et procédure de retrait.
- [ ] Conservation : durées justifiées par catégorie, purge, sauvegardes, obligations et exceptions.
- [ ] Sécurité : accès, chiffrement, sauvegardes, contrôles, vulnérabilités et incident.
- [ ] Rôles et accès : périmètre, habilitation, revue, révocation et double validation des actions sensibles.
- [ ] Modération et signalements : règles, réception privée, délais, décisions, recours et confidentialité.
- [ ] Charte de bonne conduite : respect, inclusion, refus de pression, limites de l'entraide.
- [ ] Photos et témoignages : consentement distinct, retrait, durée, mineurs et absence de publication par défaut.
- [ ] Urgences : consignes locales vérifiées, non-surveillance, orientation vers secours et professionnels.
- [ ] Contact et communication : canaux, accès, délais, consentement, désabonnement et absence d'usage commercial.
- [ ] Mentions légales : éditeur, hébergeur, contact et informations légalement exigées identifiés ; conditions d'utilisation si nécessaires.
- [ ] Vérifier notamment la loi 09-08, les formalités CNDP et les éventuels transferts internationaux ; ne pas présumer d'une conformité juridique.

## 3. Validation technique

- [ ] Exécuter `npm ci`, `npm test` et `BASE_PATH=/Foi-Pratique-Etude npm test` ; conserver les sorties, versions Node et commit. `npm test` comprend build et contrôle des liens internes.
- [ ] Construire avec les variables et la plateforme de production ; vérifier le déploiement réel et son URL canonique, sous-chemin, sitemap et robots.
- [ ] Parcourir liens internes, images, erreurs 404, redirections, navigation et recherche ; vérifier les liens externes et leur destination manuellement.
- [ ] Tester sur mobile et ordinateur et les principaux navigateurs ; consigner versions et résultats.
- [ ] Examiner la console et les requêtes réseau, tester sans JavaScript les contenus essentiels, mesurer les performances sur connexion mobile.
- [ ] Tester les fonctions conditionnelles et l'absence de formulaires/notifications non approuvés ; vérifier les variables de déploiement et les secrets.
- [ ] Vérifier la supervision, la sauvegarde, la restauration et le rollback dans l'environnement réel.

## 4. Validation éditoriale

- [ ] Relecture humaine de chaque page par un auteur et un relecteur identifiés ; dater la validation et conserver les sources.
- [ ] Vérifier citations, traductions, droits et attribution ; distinguer sources officielles et réflexions indépendantes ; aucune citation inventée.
- [ ] Vérifier clarté, inclusion, non-discrimination, absence de pression ou de promesse ; orientation vers professionnels pour les sujets sensibles.
- [ ] Contrôler dates, coordonnées, prix, liens et informations locales auprès des sources compétentes ; retirer ce qui n'est pas confirmé.
- [ ] Vérifier que les textes sur contacts, consentement, urgence et fonctions indisponibles reflètent exactement la réalité ; ne pas faire passer les exemples pour des activités réelles.
- [ ] Soumettre photos et témoignages à validation humaine et à consentement individuel spécifique avant publication.

## 5. Validation de sécurité

- [ ] Inventorier services, données, dépendances et secrets ; analyse des vulnérabilités et mises à jour ; corriger les risques bloquants.
- [ ] Vérifier HTTPS, protections de l'hébergement et absence de secrets dans le dépôt ou le client ; limiter les privilèges et protéger les comptes d'administration par MFA si disponible.
- [ ] Avant toute fonctionnalité privée : authentification éprouvée, mots de passe et sessions sécurisés, vérification serveur des rôles, RLS testée et révocation.
- [ ] Tester validation des entrées, abus, spam, injection, XSS, CSRF selon l'architecture, limites de débit et accès direct aux ressources.
- [ ] Vérifier sauvegardes chiffrées, journalisation minimale sans données sensibles et double validation des actions sensibles.
- [ ] Tester réponse aux incidents, restauration et signalement des vulnérabilités par un canal privé. Aucun compte ou formulaire ne doit être ouvert tant que ces contrôles applicables ne sont pas passés.

## 6. Validation d'accessibilité

- [ ] Tester au clavier seul : ordre du focus, visibilité, menu, filtres, formulaires et absence de piège ; test lecteur d'écran sur parcours représentatifs.
- [ ] Contrôler contrastes, zoom 200 % et réagencement à 320 CSS px ; lisibilité avec agrandissement du texte et thèmes clair/sombre.
- [ ] Vérifier titres hiérarchiques, structure sémantique, langue, textes alternatifs utiles, liens explicites, libellés, erreurs et annonces de statut.
- [ ] Vérifier tailles des cibles, espacement, mouvement réduit, navigation et authentification accessibles lorsque disponibles.
- [ ] Exécuter axe/Lighthouse puis un audit humain WCAG 2.2 AA ; documenter les écarts et les corriger. Aucun score automatique ne suffit à déclarer la conformité.

## 7. Validation SEO

- [ ] Vérifier un seul H1 pertinent par page, hiérarchie des titres, title et description uniques, URLs et liens internes cohérents.
- [ ] Contrôler canonical, Open Graph, données structurées et validité Schema.org, sitemap et robots sur l'URL réellement déployée.
- [ ] Vérifier indexabilité souhaitée et pages noindex ; mesurer performance réelle et poids des images ; corriger les liens morts.

## 8. Validation mobile

- [ ] Tester petits et grands écrans, portrait/paysage, appareils tactiles et réseau lent ; vérifier aucun débordement horizontal.
- [ ] Tester menu, filtres, liens, focus, zoom, tailles des cibles et lisibilité sur iOS/Safari et Android/Chrome, puis sur navigateurs disponibles ; noter appareil et version.
- [ ] Vérifier chargement des images, messages d'erreur et parcours sans compte ; tester sur ordinateur et navigateurs majeurs également.

## 9. Validation de chaque activité

- [ ] Confirmer auprès de l'organisateur titre, type, statut, date, heure, fuseau, mode, lieu ou lien, accès et consignes pratiques.
- [ ] Vérifier public, niveau, langues, capacité et places, canal d'inscription fonctionnel ou absence d'inscription ; ne pas promettre de confirmation automatique.
- [ ] Vérifier l'identité et l'accord explicite du contact autorisé, le canal privé et l'autorisation de publication ; ne pas publier d'adresse personnelle sans accord.
- [ ] Vérifier accessibilité, sécurité et annulation/report ; relecture humaine et approbation avant publication ; retirer les données périmées.
- [ ] Ne jamais publier d'exemple fictif, ni de lieu non confirmé ou de lien d'inscription inopérant.

## 10. Validation des contacts

- [ ] Vérifier identité, rôle, canal et accord explicite, étendue et durée de publication ; privilégier une adresse générique ou un formulaire privé.
- [ ] Tester l'acheminement privé, les droits d'accès, la modération, la réponse dans le délai annoncé et la procédure d'absence.
- [ ] Informer de la finalité, conservation, droits et retrait ; interdire tout usage commercial et partage non autorisé.
- [ ] Prévoir suppression rapide d'un contact à sa demande et vérification périodique ; ne jamais publier un numéro personnel sans autorisation.

## 11. Validation des consentements

- [ ] Définir base légale et nécessité de chaque collecte ; faire examiner le caractère sensible des données de pratique religieuse et les règles concernant les mineurs.
- [ ] Présenter cases séparées et non précochées pour communications, annuaire et photos, sans conditionner l'accès aux contenus publics.
- [ ] Tester preuve horodatée et versionnée, retrait aussi facile que l'accord, arrêt des communications et retrait effectif de visibilité.
- [ ] Vérifier droits, purge, destinataires et procédure d'assistance par canal privé ; ne lancer aucune collecte avant validation.

## 12. Validation des rôles et permissions

- [ ] Documenter les rôles visiteur, membre, accueil, groupe, district/région et administrateur et leurs périmètres minimaux.
- [ ] Tester les accès positifs et négatifs côté serveur et base pour chaque rôle, groupe et utilisateur, y compris accès direct et export.
- [ ] Tester attribution, expiration, révocation et changement de rôle ; contrôler audit et double validation pour actions sensibles.
- [ ] Former les responsables et effectuer une revue périodique des habilitations. Ces fonctions ne sont pas actuellement actives.

## 13. Plan progressif sur 90 jours

| Période | Phase et livrables | Porte de décision |
|---|---|---|
| J1–J20 | Phase 1 : relecture foi/pratique/étude, Gongyo, concepts, biographies, encouragements, ressources responsables ; inventorier éditeur, hébergeur et politiques. | Identité et sources confirmées ; aucune collecte. |
| J21–J30 | Phase 1 : validation juridique, accessibilité, sécurité et contact privé simple uniquement si prêt ; publication éditoriale. | Go/no-go formel ; sinon report, contact fermé. |
| J31–J45 | Phase 2 : confirmer activités et contacts, vérifier lieu, date, accès et autorisations ; ouvrir agenda réel progressivement. | Checklist activité et contact signées ; sinon agenda vide. |
| J46–J60 | Phase 3 : prototype comptes, préférences, consentements et inscriptions/rappels, suppression ; pilote fermé volontaire si contrôles complets. | Tests des rôles, droits, incident et consentement réussis ; sinon pas de collecte. |
| J61–J75 | Phase 4 : outils responsables, permissions, gestion d'activités et inscriptions ; formation et pilote restreint. | Audit sécurité, revue des accès et validation humaine. |
| J76–J90 | Phase 5 : évaluer annuaire, partage, photos, modération et notifications ; ouvrir seulement les fonctions prêtes, progressivement. | Consentements, signalement, modération et capacité opérationnelle validés ; report possible. |

Les phases 3 à 5 sont des objectifs conditionnels, pas des engagements de disponibilité à 90 jours. Mesurer les retours volontaires sans données inutiles et tenir un registre des décisions.

## 14. Communication interne avant lancement

- Désigner pilote, suppléant, éditeur, sécurité/données, modération et responsables de groupes ; communiquer par canal privé autorisé, jamais par liste publique.
- J1–J20 : partager périmètre, état réel, règles de confidentialité et points à valider ; recueillir les corrections sans données sensibles.
- J21–J30 : communiquer la date uniquement après go/no-go, les limites du site, les contacts vérifiés et la procédure de remontée ; diffuser une FAQ et les consignes de non-publication.
- À chaque phase : informer des fonctions réellement ouvertes, responsabilités, délais et procédure de retrait ; ne pas ajouter des personnes à un groupe ou envoyer des communications sans accord.
- En cas de report ou incident : informer rapidement les personnes concernées par un canal adapté, expliquer mesures et prochain point sans divulguer de données.

## 15. Formation des responsables

Avant toute habilitation : module accueil sans pression et inclusion ; minimisation et confidentialité ; consentement et retrait ; gestion des activités et accès limités ; modération et signalement ; urgences et orientation ; sécurité des comptes, phishing et incident. Exercices : retrait d'une photo, refus de participation, fuite de données, demande urgente et accès hors groupe. Évaluer par mise en situation, conserver la date et le périmètre de l'habilitation, prévoir recyclage annuel et à chaque changement important, révoquer l'accès au départ.

## 16. Maintenance mensuelle

Chaque mois : responsable technique vérifie disponibilité, erreurs, dépendances, déploiements, secrets et sauvegardes ; responsable éditorial relit liens externes, activités, dates, contacts et sources ; référent données révise accès, consentements, purges et demandes de droits ; modération examine signalements et délais. Consigner résultats, risques, correctifs, responsable et échéance ; tester une restauration régulièrement et après changement majeur. Réviser les politiques après évolution du traitement ou incident.

## 17. Gestion des incidents

1. Détecter et signaler via un canal privé opérationnel ; si indisponible, suspendre le traitement concerné et alerter directement les responsables habilités.
2. Qualifier gravité et impact ; désigner un pilote et préserver les preuves sans diffuser de données sensibles.
3. Contenir : désactiver service, révoquer sessions/clés compromises, isoler et sauvegarder les éléments nécessaires.
4. Évaluer les données, personnes, durée et risques ; consulter le responsable des données et un conseil pour les obligations de notification CNDP et personnes concernées et les délais applicables.
5. Informer de façon factuelle les personnes concernées lorsque requis, sans promesse infondée ; proposer des mesures de protection et un contact privé.
6. Corriger, restaurer et tester avant réouverture ; documenter chronologie, décisions et actions ; faire un retour d'expérience et vérifier les mesures correctives.
7. En cas de danger immédiat pour une personne, orienter vers les secours ; le site ne fournit pas de réponse d'urgence.

## 18. Sauvegarde, restauration et rollback

- Identifier les données et configurations critiques, propriétaires, emplacement, chiffrement, durée et fréquence ; les sources versionnées ne remplacent pas une sauvegarde des services et données.
- Avant collecte, configurer des sauvegardes automatiques chiffrées, distinctes de la production, accès restreint et clés protégées ; appliquer les durées validées et tenir compte des suppressions lors des restaurations.
- Tester mensuellement les sauvegardes et périodiquement une restauration isolée complète : vérifier intégrité, permissions, version, délais et absence d'exposition ; consigner la preuve.
- Définir RPO/RTO selon les besoins réels et les valider après mesure ; ne pas présumer qu'un hébergeur sauvegarde tout.
- Avant déploiement noter commit/version et configuration stable, vérifier que les migrations sont réversibles ou planifier leur reprise. En incident : arrêter les écritures si nécessaire, redéployer la version stable depuis la plateforme, restaurer les données si requis, vérifier intégrité et accès, puis communiquer la reprise. Ne jamais écraser des données sans accord du responsable et analyse d'impact.
