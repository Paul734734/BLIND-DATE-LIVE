# Sprint 17 — Fondations backend

## Objectif

Introduire le premier service API sans modifier la maquette ni remplacer les écrans frontend existants.

## Livrables

- Service NestJS isolé dans `services/api`.
- Configuration d'environnement validée au démarrage.
- Préfixe versionné `/api/v1`.
- Helmet, CORS explicite, validation stricte et rate limiting.
- Prisma 6 et PostgreSQL avec migration initiale.
- Modèles utilisateur, rôles, états de compte et journal d'audit.
- Endpoint de santé avec contrôle PostgreSQL.
- Conteneur Docker API et intégration Docker Compose.
- CI backend et tests unitaires.

## Critères de sortie

- [x] Installation des dépendances API réussie en CI.
- [x] Prisma Client généré et schéma validé.
- [x] Migration appliquée sur PostgreSQL 16 vierge en CI.
- [ ] Endpoint vérifié en HTTP : 200 lorsque PostgreSQL est disponible.
- [x] Service Health testé : erreur de disponibilité si PostgreSQL ne répond pas.
- [x] Tests unitaires (6), typecheck et build backend réussis.
- [x] CI frontend existante conservée et réussie.
- [x] Configuration Docker Compose validée.

## Limites connues

Le Dockerfile API n'a pas encore fait l'objet d'un build de conteneur dans la CI. Le démarrage HTTP et le scénario de santé complet restent à tester en intégration locale/staging. Les dépendances sont installées par `npm install` ; le lockfile dédié API reste à ajouter.

## Hors périmètre

OTP/SMS, authentification, sessions, autorisation métier, paiement, matching, chat, scoring et administration fonctionnelle. Ces domaines arrivent dans les prochains sprints et ne sont pas présentés comme disponibles à l'issue de ce sprint.
