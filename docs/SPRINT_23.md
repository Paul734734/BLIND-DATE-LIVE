# Sprint 23 — Espace couple, messagerie et sécurité

## Référence fonctionnelle

Cahier des charges — espace couple et échanges privés :

- Une conversation privée entre les deux partenaires.
- Messages texte persistés.
- Notifications internes.
- Possibilité de bloquer et signaler.
- Dissolution du couple et fermeture de la conversation.

## Livré

- Conversation persistante créée à la formation du couple.
- Historique des 50 derniers messages, accès réservé aux deux membres du couple actif.
- Envoi de messages texte (1 à 5 000 caractères), horodatage et accusés de lecture.
- Vérification du couple actif et des blocages à chaque lecture/envoi.
- Dissolution du couple : fermeture de la conversation, conservation de l'historique et libération des réservations de matching.
- Blocage/déblocage d'un membre ; un blocage empêche le chat et exclut les deux personnes des futurs cycles de matching.
- Signalement avec catégorie et description.
- File de signalements consultable par Direction et Super Admin, avec suivi et clôture.
- Notifications internes persistées pour proposition de matching, couple formé, nouveau message et dissolution.
- Centre de notifications PWA, marquage individuel et global comme lu.
- Écrans PWA Couple/Messages et notifications.
- Tests HTTP couvrant conversation privée, lecture, blocage, signalement, revue et dissolution.

## Limites assumées

- Le rafraîchissement de la conversation utilise un polling PWA de 5 secondes ; le transport WebSocket pourra remplacer ce mécanisme.
- Les pièces jointes photo et messages vocaux ne sont pas activés. Le stockage privé S3 compatible sera raccordé après choix du fournisseur.
- Les notifications sont stockées dans l'application ; les notifications push navigateur/mobile nécessitent la configuration VAPID/fournisseur.
- Les signalements sont enregistrés et consultables par l'administration ; les procédures opérationnelles, SLA et sanctions doivent être validés par la Direction.
- Un blocage suspend les échanges et exclut le duo du matching futur ; la dissolution du couple reste une action distincte.

## Confidentialité et sécurité

- Un message ne peut être lu que par les membres du couple.
- L'identité du partenaire n'est exposée qu'après formation du couple.
- Le contenu des messages n'est jamais écrit dans le journal d'audit.
- Le journal conserve uniquement l'identifiant du message, l'identifiant de conversation et la longueur du texte.
- Les notifications ne contiennent pas le contenu des messages.
- Les signalements sont accessibles uniquement aux rôles d'administration autorisés.

## Critères de sortie

- [ ] Migration appliquée sur PostgreSQL vierge.
- [ ] Prisma generate/validate, typecheck, tests backend et build réussis.
- [ ] Lint, tests frontend et build réussis.
- [ ] Parcours à deux comptes vérifié : envoi, lecture, blocage, signalement et dissolution.
