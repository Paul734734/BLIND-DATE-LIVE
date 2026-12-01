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
- Endpoint de santé avec contrôle réel de PostgreSQL.
- Conteneur Docker API et intégration Docker Compose.
- Contrôles CI backend et tests unitaires.

## Critères de sortie

- [ ] Installation des dépendances API réussie.
- [ ] Prisma Client généré et schéma validé.
- [ ] Migration appliquée sur PostgreSQL vierge.
- [ ] `GET /api/v1/health` retourne 200 lorsque PostgreSQL est disponible.
- [ ] Le health check retourne 503 si PostgreSQL est indisponible.
- [ ] Tests, typecheck et build backend réussis.
- [ ] CI frontend existante conservée.
- [ ] Docker Compose valide.

## Hors périmètre

OTP/SMS, authentification, sessions, autorisation métier, paiement, matching, chat, scoring et administration fonctionnelle. Ces domaines arrivent dans les sprints suivants et ne sont pas présentés comme disponibles à l'issue de ce sprint.
