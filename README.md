# Blind Date Live

![CI](https://github.com/Paul734734/BLIND-DATE-LIVE/actions/workflows/ci.yml/badge.svg)

Plateforme camerounaise de rencontres, de jeux et de compétition : matching par IA, espace couple,
défis, classements, lives hebdomadaires TikTok, finale à Douala. **PWA mobile-first** (Android et iOS
via navigateur), paiements Mobile Money, marché initial : Cameroun (FCFA, `Africa/Douala`).

> Référence fonctionnelle : [`docs/CAHIER_DES_CHARGES.md`](docs/CAHIER_DES_CHARGES.md)
> Feuille de route du dépôt : [`docs/ROADMAP.md`](docs/ROADMAP.md)
> Identité visuelle : [`docs/DESIGN.md`](docs/DESIGN.md)

## Stack

| Couche      | Technologie                         |
| ----------- | ----------------------------------- |
| Frontend    | React + TypeScript + Tailwind (PWA) |
| Backend     | NestJS (TypeScript)                 |
| Données     | PostgreSQL 16, Redis 7              |
| Temps réel  | WebSockets                          |
| Paiements   | CamPay, Maviance (Mobile Money)     |
| Déploiement | Docker + cloud                      |

## Structure

```
apps/        applications (web PWA, api)
packages/    code partagé (règles métier, types, design tokens)
design/      template UI et logo de référence
docs/        cahier des charges, roadmap, conventions, design
```

## Démarrage

```bash
nvm use                      # Node 22 (voir .nvmrc)
npm install
cp .env.example .env         # puis remplacer les "change_me"
npm run infra:up             # PostgreSQL + Redis en local
```

## Principes non négociables

Consentement mutuel · VIP sans avantage compétitif · cadeaux ≠ votes ≠ points · résultats calculés
par règles fixes et auditables · aucun paiement confirmé côté navigateur · sécurité avant croissance.

## Licence

Projet propriétaire — tous droits réservés.
