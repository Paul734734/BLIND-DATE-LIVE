# État de réalisation

Dernière revue : 1er décembre 2026, après livraison technique du sprint 17 sur la branche dédiée.
Référence de livraison : PR #10, commit `84f4b8c9eafbc9137d65a147bed7eb9df767899e`.
La PR attend son intégration dans `main` après les contrôles CI.

Ce document distingue les éléments présents dans le dépôt des fonctions réellement opérationnelles en production.

## Synthèse

Les sprints 01 à 16 du socle frontend sont intégrés dans `main`. La PWA possède une identité visuelle, une landing initiale, des composants de design system, des écrans de démonstration et des bases de navigation responsive.

Le sprint 17 introduit un service NestJS, Prisma/PostgreSQL, une migration initiale, un endpoint de santé, les protections HTTP de base, Docker Compose et une CI backend. **La plateforme n'est toujours pas exploitable comme service de rencontres en production** : l'authentification, les paiements, le matching, la messagerie, les compétitions et l'administration métier restent à développer.

## État par phase

### Phase 0 — Audit et cadrage : partiel

Présent : CDC Markdown, DCT transmis, maquette, architecture, roadmap et audit initial. Le dépôt distant et les branches sont vérifiés.

Restant : comparer toute version DOCX de référence si elle est fournie ; consigner les décisions produit encore ouvertes et les dépendances externes.

### Phase 1 — Socle et identité : partiel avancé

Présent : monorepo npm, PWA React/TypeScript, logo, tokens, composants, landing, écrans Matching/Profil/Couple de démonstration, responsive de base, PostgreSQL 16, Redis 7 et CI frontend. Le sprint 17 ajoute `services/api` avec NestJS, configuration validée, Helmet, CORS explicite, ValidationPipe, rate limiting, Prisma 6, modèles utilisateur/rôles/états, journal d'audit, migration initiale, health check PostgreSQL, Dockerfile et service Compose.

Preuves CI de la PR #10 : frontend (format, ESLint, TypeScript, tests, build et configuration Compose) réussi ; backend (installation, génération et validation Prisma, migration PostgreSQL, typecheck, 6 tests unitaires et build) réussi.

Restant : exécuter et documenter le service API en environnement local/staging, tester les routes HTTP en intégration, valider visuellement aux largeurs 320–1920 px, finaliser les sections publiques et routes absentes, puis construire OTP, sessions, contrôle d'âge, profils, permissions et back-office initial.

### Phase 2 — Paiements : non commencé

Les tarifs et règles sont documentés. Restent les commandes, adaptateurs CamPay/Maviance, webhooks authentifiés, idempotence, registre append-only, remboursements, rapprochement et tests sandbox officiels.

### Phase 3 — Matching : non commencé

Les règles et le modèle de compatibilité sont documentés. Restent le questionnaire privé, le moteur déterministe versionné, les filtres mutuels, propositions, cooldowns et formation atomique du couple.

### Phase 4 — Espace couple : maquettes et démo seulement

Premiers composants et écran Couple avec données de démonstration présents. Restent la persistance, les invitations et dissolution, le chat temps réel, les médias privés, le blocage, le signalement, les notifications et les contrôles d'accès.

### Phase 5 — Compétitions : non commencé

Les formules XP/PCH/PCS et les règles sont décrites dans le CDC/DCT. Restent les défis versionnés, l'auto-évaluation serveur, le ledger immuable, les classements, snapshots, divisions, départages et qualifications testés.

### Phase 6 — Lives, votes et cadeaux : non commencé

Les règles sont documentées. Restent la sélection des six couples, la confirmation admin, les votes anti-doublon et anti-fraude, la clôture, les cadeaux et la ventilation financière.

### Phase 7 — Finale : non commencé

Les règles de finale sont documentées. Restent les outils jury, la normalisation 60/40, la gestion des dix finalistes, les budgets, consentements, audit et répétition opérationnelle.

### Phase 8 — Audit final et lancement : non commencé

La CI frontend et backend existe. Restent les tests E2E, sécurité, charge, monitoring, sauvegardes/restauration, staging/production et recette complète.

### Phase 9 — Applications natives : hors V1

La PWA est le client initial. Les applications Android/iOS seront engagées après financement et réutiliseront la même API et les mêmes règles serveur.

## Preuves vérifiées

- PR #10 : branche `sprint/17-api-foundations`, commit de code `3c6dfe9`, complété par les corrections de formatage et la couverture de test.
- CI du dernier commit de la PR : jobs frontend et backend terminés avec succès.
- Backend : Prisma Client généré ; schéma Prisma validé ; migration initiale appliquée sur PostgreSQL 16 ; typecheck, 6 tests unitaires et build NestJS réussis.
- Frontend : format, ESLint, TypeScript, tests, build et `docker compose config --quiet` réussis.
- La CI ne prouve pas encore un déploiement, un test navigateur, un build de conteneur API, ni un parcours HTTP de bout en bout.
- Les écrans connectés visibles dans le frontend utilisent encore des données de démonstration ; ils ne constituent pas des parcours utilisateurs reliés à un serveur.
- Le fournisseur SMS, les comptes marchands Mobile Money et les identifiants de stockage objet ne sont pas encore configurés.

## Écarts frontend encore connus

- Les sections publiques et ancres de navigation listées dans `docs/RECETTE_VISUELLE.md` ne sont pas toutes implémentées.
- Les écrans Messages, Défis, Événements, Classement, Abonnement et Paramètres restent à construire et à faire valider sur la base de maquettes approuvées.
- Les visuels de couple, présentateur et profils finaux restent à fournir ; certaines illustrations actuelles sont des approximations SVG.
- L'aide d'installation iOS (« Partager → Sur l'écran d'accueil ») reste à faire.
- La validation responsive et Lighthouse en navigateur réel n'est pas attestée par la CI actuelle.

## Règles de livraison

1. Une branche par sprint, créée depuis le dernier `main` validé.
2. Un périmètre borné avec critères d'acceptation et tests avant développement.
3. Exécuter les contrôles disponibles ; une CI verte ne remplace pas les tests manuels requis.
4. Mettre à jour ce document et la roadmap avec les preuves réellement obtenues.
5. Pousser le sprint sur sa branche, ouvrir une PR et attendre les contrôles avant intégration.
6. Ne jamais déclarer un fournisseur, une fonction financière ou un parcours de production actif sans intégration et vérification réelles.

## Prochain chantier recommandé

**Sprint 18 — identité et authentification.** Construire inscription par numéro, adaptateur SMS avec mode test isolé, OTP à durée limitée et usage unique, sessions sécurisées, contrôle d'âge adulte, consentements, profils initiaux et autorisation serveur par rôle. Le mode test OTP ne doit jamais être activable en production.
