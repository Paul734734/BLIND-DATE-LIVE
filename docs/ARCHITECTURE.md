# Architecture cible et état actuel

## État actuel

Le dépôt est un monorepo npm avec `apps/web`, une PWA React/TypeScript/Vite, et `services/api`, un service NestJS versionné sous `/api/v1`. PostgreSQL 16 et Redis 7 sont orchestrés en développement via Docker Compose. Prisma 6 gère le schéma et la migration initiale PostgreSQL. Les domaines métier restent à implémenter progressivement. Voir [`AUDIT_INITIAL.md`](AUDIT_INITIAL.md) et [`SPRINT_17.md`](SPRINT_17.md).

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
- CamPay, Maviance, SMS et IA sont derrière des interfaces/adaptateurs. Aucun succès de paiement n’est simulé en production ; un mock est limité aux tests et environnements explicitement identifiés.
- L’IA peut proposer questions/défis, mais ne modifie ni scoring officiel, qualification, sanction ni décision de paiement.
- Dates persistées en UTC ; calculs de période métier dans `Africa/Douala` ; montants en entiers FCFA.
- Les événements critiques (webhook, changement de droits, ledger score, vote, remboursement, modération) sont idempotents et auditables.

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

1. Confirmer le DOCX V3 et figer les versions de règles, puis établir conventions de sécurité et de données.
2. Terminer design system, navigation et landing depuis les assets validés ; créer navigation/routes accessibles.
3. Introduire API NestJS, configuration d’environnements, health checks, migration SQL et CI backend.
4. Réaliser identité, OTP fournisseur abstrait, sessions, contrôle âge, rôles, profils et consentements.
5. Implémenter commandes, CamPay/Maviance, webhooks authentifiés, idempotence et ledger avant toute activation réelle.
6. Implémenter moteur matching déterministe, propositions atomiques, acceptation mutuelle et cycle de couple.
7. Ajouter espace couple, chat, médias, notifications, blocage et signalement.
8. Ajouter défi versionné, ledger XP/PCH/PCS, classement, division, sélection live et recette de saison.
9. Ajouter scrutins, cadeaux/ventilation, commissions et tableaux de bord après intégrité financière.
10. Finaliser modération/finance/admin, tests de sécurité/charge, sauvegarde/restauration, monitoring et déploiement.

## Décisions encore à prendre avant le lancement

- Vérifier le DOCX de référence, les contrats et la documentation officielle des prestataires.
- Définir le fournisseur SMS, politique d’expiration/limitation OTP, durée et révocation des sessions.
- Choisir la stratégie de lockfile, le fournisseur de stockage objet, et les règles de gestion des migrations.
- Définir les régions d’hébergement, objectifs RPO/RTO, durées de conservation et procédure d’effacement.
- Valider les règles juridiques camerounaises, droit à l’image, concours, remboursements, taxes et commissions.
- Obtenir les autorisations nécessaires pour paiements, diffusion, SMS, push et fournisseurs tiers.

Ces décisions ne bloquent pas le développement local des fondations, mais doivent rester des paramètres explicites et ne pas être inventées comme garanties opérationnelles.
