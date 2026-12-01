# Architecture cible et état actuel

## État actuel

Le dépôt est un monorepo npm avec `apps/web`, une PWA React/TypeScript/Vite, et `services/api`, un service NestJS versionné sous `/api/v1`. PostgreSQL 16 et Redis 7 sont orchestrés en développement via Docker Compose. Prisma 6 gère les migrations.

Le backend comprend désormais le socle HTTP, la gestion des utilisateurs et rôles, l'OTP abstrait, le contrôle d'âge, les consentements et les sessions rotatives. Le fournisseur SMS réel n'est pas encore sélectionné. Les domaines paiement, matching, couple, messagerie, compétition, live et administration restent à implémenter. Voir [`SPRINT_17.md`](SPRINT_17.md), [`SPRINT_18.md`](SPRINT_18.md) et [`ACCESS_REQUIREMENTS.md`](ACCESS_REQUIREMENTS.md).

## Architecture cible par couches

```text
Navigateur/PWA ── HTTPS/REST v1 ── API NestJS modulaire ── PostgreSQL
       │                  │                 │               │
       ├── WebSocket ─────┘                 ├── Redis/queues
       ├── service worker                   ├── stockage objet S3-compatible
       └── notifications                    └── adaptateurs externes isolés
                                               ├── CamPay / Maviance
                                               ├── SMS OTP
                                               └── IA (assistive, non autoritaire)
```

Les clients Android/iOS futurs consommeront les mêmes règles métier et API. Le frontend ne sera jamais la source de vérité d’un paiement, d’une permission, d’un score, d’un vote ou d’une qualification.

## Principes de conception

- NestJS découpe les responsabilités par domaines : identité, profils, abonnements/paiements, matching, couples/messagerie, défis/scoring, live/votes/cadeaux, influenceurs, modération, finance et administration.
- Les règles calculables (tarifs, compatibilité déterministe, XP/PCH/PCS, départages, coefficients, commissions et ventilation) résident dans des services métier purs, versionnés et testables.
- Les contrôles d’autorisation sont appliqués côté serveur sur chaque ressource, avec rôles et permissions minimales. Les actions sensibles produisent des journaux d’audit.
- PostgreSQL conserve les états transactionnels et historiques nécessaires. Les opérations financières et compétitives utilisent transactions SQL, clés d’idempotence/événements uniques, contraintes et ledger append-only.
- Redis sert au cache, rate limiting, présence et transport de tâches temps réel, jamais de registre financier canonique.
- Les médias volumineux sont stockés dans un bucket privé S3-compatible avec URL signée, quotas, validation MIME/taille, politiques d’accès et cycle de suppression documenté.
- CamPay, Maviance, SMS et IA sont derrière des interfaces/adaptateurs. Aucun succès de paiement n'est simulé en production ; un mock est limité aux tests et environnements explicitement identifiés.
- L’IA peut proposer questions/défis, mais ne modifie ni scoring officiel, qualification, sanction ni décision de paiement.
- Dates persistées en UTC ; calculs de période métier dans `Africa/Douala` ; montants en entiers FCFA.
- Les événements critiques (webhook, changement de droits, ledger score, vote, remboursement, modération) sont idempotents et auditables.
- Les refresh tokens sont opaques, stockés sous forme de HMAC et rotatifs ; les sessions sont vérifiées côté serveur sur chaque requête authentifiée. Les cookies de refresh sont HttpOnly et le renouvellement vérifie l'origine autorisée.

## Domaines et frontières de données

| Domaine                | Responsabilité canonique                                                                            |
| ---------------------- | --------------------------------------------------------------------------------------------------- |
| Identité               | Téléphone vérifié, OTP, sessions, état du compte, âge et rôles.                                     |
| Profil                 | Données publiques choisies, préférences, consentements et questionnaire privé.                      |
| Paiement               | Commande, événements prestataire, transaction, remboursement et registre financier.                 |
| Abonnement             | Crédits en attente, périodes d’accès et activation simultanée d’un couple.                          |
| Matching               | Score déterministe versionné, disponibilité, propositions, refus et acceptations.                   |
| Couple                 | Membres, cycle de vie, éligibilité et dissolution.                                                  |
| Conversation           | Messages et médias accessibles uniquement aux deux membres selon les droits.                        |
| Compétition            | Défis/version/barème, tentatives, XP individuel, PCH hebdo, PCS saisonnier, divisions et snapshots. |
| Événements             | Lives, scrutins, votes uniques et finale jury/public 60/40.                                         |
| Économie communautaire | Cadeaux sans points/votes, fonds internes non retirables, attributions d’influenceur.               |
| Confiance et sécurité  | Signalements, blocages, dossiers, sanctions, recours et accès privilégiés audités.                  |
| Administration         | Cas d’usage par rôle, séparation finance/modération/compétition et audit.                           |

Les relations physiques ne deviennent pas automatiquement des suppressions en cascade : la conservation, l’anonymisation et l’effacement doivent suivre les obligations applicables et la politique produit validée.

## Séquence de réalisation recommandée

1. Terminer les écrans PWA d'identité et les connecter au backend OTP/session.
2. Construire les profils, préférences et questionnaires privés.
3. Implémenter commandes, CamPay/Maviance, webhooks authentifiés, idempotence et ledger avant toute activation réelle.
4. Implémenter moteur matching déterministe, propositions atomiques, acceptation mutuelle et cycle de couple.
5. Ajouter espace couple, chat, médias, notifications, blocage et signalement.
6. Ajouter défis versionnés, ledger XP/PCH/PCS, classement, divisions, sélection live et recette de saison.
7. Ajouter scrutins, cadeaux/ventilation, commissions et tableaux de bord après intégrité financière.
8. Finaliser modération/finance/admin, tests de sécurité/charge, sauvegarde/restauration, monitoring et déploiement.

## Décisions encore à prendre avant le lancement

- Sélectionner un fournisseur SMS couvrant les opérateurs camerounais et obtenir ses identifiants sandbox.
- Vérifier les contrats et la documentation officielle de CamPay et Maviance.
- Choisir le fournisseur de stockage objet, l'hébergement, les régions et les objectifs RPO/RTO.
- Définir la durée et révocation des sessions, et confirmer les paramètres OTP provisoires.
- Valider les règles juridiques camerounaises, droit à l’image, concours, remboursements, taxes et commissions.
- Obtenir les autorisations nécessaires pour paiements, diffusion, SMS et push.

Ces décisions ne bloquent pas le développement local, mais doivent rester des paramètres explicites et ne pas être inventées comme garanties opérationnelles.
