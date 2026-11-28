# Rôles et permissions — cible, non implémentée

| Rôle | Accès minimal proposé |
|---|---|
| Visiteur | Contenus et agenda publics ; demande privée et inscription ouverte uniquement après activation. |
| Membre | Ses données, préférences et inscriptions ; annuaire uniquement si autorisé. |
| Accueil | Demandes attribuées et consenties, suivi limité à la mission. |
| Responsable de groupe | Activités et inscriptions de ses seuls groupes ; présences nécessaires. |
| District/région | Coordination des groupes autorisés et données agrégées quand possible. |
| Administrateur | Administration, avec séparation des fonctions et accès limité. |

Vérifier les autorisations côté serveur et par RLS, jamais par simple masquage d'interface. Accès révocable, durée limitée, revue périodique et journal sans contenu sensible. Deux personnes autorisées valident les changements sensibles (rôles, exports massifs, suppression administrative). Les responsabilités de modération et d'administration doivent pouvoir être séparées. Aucun rôle ni accès privé n'est actif aujourd'hui.
