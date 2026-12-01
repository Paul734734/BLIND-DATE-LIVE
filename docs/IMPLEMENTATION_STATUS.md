# État de réalisation

Dernière revue : 1er décembre 2026.
- Sprint 17 — PR #10 fusionnée dans `main` (fondations NestJS/Prisma).
- Sprint 18 — PR #11, branche `sprint/18-identity-auth`, commit `acb1be6`, CI frontend/backend réussie ; intégration en attente.

Ce document distingue les éléments présents dans le dépôt des fonctions réellement opérationnelles en production.

## Synthèse

Les sprints 01 à 16 du socle frontend sont intégrés dans `main`. La PWA possède une identité visuelle, une landing initiale, des composants de design system, des écrans de démonstration et des bases de navigation responsive.

Le sprint 17 a introduit un service NestJS, Prisma/PostgreSQL, une migration initiale, un endpoint de santé, les protections HTTP de base, Docker Compose et une CI backend.

Le sprint 18 ajoute les premiers parcours d'identité backend : OTP abstrait, ticket d'inscription, contrôle 18+, consentements, JWT d'accès, refresh token rotatif en cookie HttpOnly, révocation de sessions, guards JWT/RBAC et tests HTTP avec PostgreSQL. **La plateforme n'est toujours pas exploitable comme service de rencontres en production** : le fournisseur SMS réel, les écrans PWA d'authentification, les paiements, le matching, la messagerie, les compétitions et l'administration métier restent à développer.

## État par phase

### Phase 0 — Audit et cadrage : partiel

Présent : CDC Markdown, DCT transmis, maquette, architecture, roadmap et audit initial. Le dépôt distant et les branches sont vérifiés.

Restant : comparer toute version DOCX de référence si elle est fournie ; consigner les décisions produit encore ouvertes et les dépendances externes.

### Phase 1 — Socle et identité : partiel avancé

Présent :
- Monorepo npm, PWA React/TypeScript, logo, tokens, composants, landing et écrans de démonstration.
- PostgreSQL 16, Redis 7 et Docker Compose.
- API NestJS versionnée `/api/v1`, Prisma 6 et migrations PostgreSQL.
- Configuration stricte, Helmet, CORS, ValidationPipe et rate limiting.
- OTP E.164 avec hash HMAC, expiration, tentatives, cooldown, quota journalier et rate limit IP.
- Ticket d'inscription à usage unique, contrôle adulte, consentements et état de compte.
- Sessions persistées, JWT d'accès court, refresh token opaque rotatif, cookie HttpOnly, détection de rejeu et révocation.
- Déconnexion, consultation/révocation des sessions et guards JWT/RBAC initiaux.

Preuves CI :
- Sprint 17, PR #10 fusionnée : frontend et backend réussis ; migration PostgreSQL, tests, typecheck et build réussis.
- Sprint 18, PR #11 : frontend et backend terminés avec succès ; migration PostgreSQL, typecheck, build et 19 tests unitaires/HTTP réussis.

Restant :
- Intégrer un véritable fournisseur SMS ; le mode local n'envoie aucun message et utilise le code de développement configuré.
- Construire les écrans PWA d'inscription, OTP, connexion, onboarding, profil et gestion de session.
- Tester visuellement aux largeurs 320–1920 px.
- Compléter les permissions fines, la vérification d'identité renforcée selon le risque et les parcours support/recours.
- Ajouter un lockfile dédié à `services/api` et tester le build de son image Docker.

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

La CI frontend et backend existe. Restent les tests E2E complets, sécurité, charge, monitoring, sauvegardes/restauration, staging/production et recette complète.

### Phase 9 — Applications natives : hors V1

La PWA est le client initial. Les applications Android/iOS seront engagées après financement et réutiliseront la même API et les mêmes règles serveur.

## Preuves vérifiées

- PR #10 fusionnée : socle NestJS/Prisma et migration initiale.
- PR #11, commit `acb1be6` : jobs GitHub Actions frontend et backend en conclusion `success`.
- Backend sprint 18 : Prisma generate/validate, migrations PostgreSQL 16, TypeScript, build et 19 tests réussis.
- Tests HTTP : demande OTP, vérification, refus d'inscription mineure, inscription adulte, accès protégé, rotation et rejeu de refresh token, déconnexion et révocation.
- Frontend : format, ESLint, TypeScript, tests, build et configuration Docker Compose réussis.
- La CI ne prouve pas encore un déploiement, un test navigateur réel, un build d'image API ou l'envoi d'un SMS.
- Les écrans frontend existants utilisent encore des données de démonstration ; ils ne constituent pas des parcours utilisateurs complets connectés à l'API.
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

**Sprint 19 — Authentification et onboarding PWA.** Connecter l'interface React à l'API, créer les écrans inscription/OTP/connexion, le stockage mémoire de l'access token, le refresh cookie, les routes protégées, l'onboarding profil et les états de compte, sans modifier la direction artistique de la maquette.
