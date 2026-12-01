# État de réalisation

Dernière revue : 1er décembre 2026.

- Sprints 01 à 16 : socle frontend intégré dans `main`.
- Sprint 17 : API NestJS/Prisma, PR #10 fusionnée.
- Sprint 18 : identité backend et sessions sécurisées, PR #11 fusionnée.
- Sprint 19 : parcours d'authentification PWA, PR #13, branche `sprint/19-pwa-auth-onboarding`, CI frontend/backend réussie.

Ce document distingue les éléments présents dans le dépôt des fonctions réellement opérationnelles en production.

## Synthèse

Le produit possède maintenant une PWA React/TypeScript, une API NestJS, PostgreSQL/Prisma, une migration d'identité, les premiers endpoints d'authentification et les écrans PWA d'inscription, OTP, connexion et onboarding.

**BLIND DATE LIVE n'est pas encore prêt pour une ouverture publique.** Le parcours OTP utilise uniquement un adaptateur local de développement ; aucun SMS réel n'est envoyé. Les abonnements/paiements, le profil détaillé, le questionnaire, le matching, le couple, la messagerie, les défis, les compétitions, les lives, les votes, les cadeaux et le back-office restent à construire.

## État par phase

### Phase 0 — Audit et cadrage : partiel

Présent : CDC Markdown, DCT transmis, maquette, architecture, roadmap et audit initial.

Restant : comparer toute version DOCX de référence si elle est fournie ; consigner les décisions produit encore ouvertes et les dépendances externes.

### Phase 1 — Socle, PWA et identité : partiel avancé

Présent :

- Monorepo npm, PWA React/TypeScript/Vite, logo, tokens, composants, landing initiale et responsive de base.
- PostgreSQL 16, Redis 7 et Docker Compose.
- API NestJS versionnée sous `/api/v1`, Prisma 6, migrations PostgreSQL.
- Configuration stricte, Helmet, CORS, ValidationPipe et rate limiting.
- OTP E.164 avec hash HMAC, expiration, tentatives, cooldown, quota journalier et mode local.
- Ticket d'inscription à usage unique, contrôle 18+, consentements et états de compte.
- Sessions persistées, JWT d'accès court, refresh token opaque rotatif dans cookie HttpOnly, détection de rejeu et révocation.
- Guards JWT/RBAC initiaux, liste/révocation de sessions, contrôle d'origine du refresh.
- Client API frontend avec cookies inclus, access token conservé en mémoire et récupération du profil.
- Écrans PWA inscription/connexion par téléphone, vérification OTP, onboarding et espace membre initial.
- Routes membres protégées ; aucune donnée de démonstration n'est présentée comme donnée réelle dans l'espace membre connecté.

Preuves CI :

- Sprint 17 : PR #10 fusionnée ; migration PostgreSQL, tests, typecheck et build réussis.
- Sprint 18 : PR #11 fusionnée ; 19 tests backend unitaires/HTTP, typecheck, migration et build réussis.
- Sprint 19 / PR #13 : jobs frontend et backend en conclusion `success`.
- Frontend sprint 19 : format, ESLint, TypeScript, 146 tests et build réussis.
- Backend : Prisma generate/validate, migration, typecheck, 19 tests et build réussis.
- Docker Compose : configuration validée.

Restant :

- Intégrer un fournisseur SMS réel et ses identifiants sandbox.
- Finaliser le texte légal des conditions et de la politique de confidentialité avant de demander un consentement de production.
- Construire l'édition du profil, les préférences et le questionnaire privé.
- Finaliser les sections publiques et tous les écrans membres selon les maquettes.
- Compléter les permissions fines, vérification d'identité renforcée, support et recours.
- Ajouter un lockfile dédié à `services/api`, tester le build d'image API et exécuter des tests navigateur/PWA réels.
- Auditer l'installation, le mode hors ligne, les notifications push et la performance sur appareils Android modestes.

### Phase 2 — Paiements : non commencé

Les tarifs et règles sont documentés. Restent les commandes, adaptateurs CamPay/Maviance, webhooks authentifiés, idempotence, registre append-only, remboursements, rapprochement et tests sandbox officiels.

### Phase 3 — Matching : non commencé

Les règles et le modèle de compatibilité sont documentés. Restent le questionnaire privé, le moteur déterministe versionné, les filtres mutuels, propositions, cooldowns et formation atomique du couple.

### Phase 4 — Espace couple : maquettes et démo seulement

Restent la persistance, les invitations et dissolution, le chat temps réel, les médias privés, le blocage, le signalement, les notifications et les contrôles d'accès.

### Phase 5 — Compétitions : non commencé

Restent les défis versionnés, l'auto-évaluation serveur, le ledger immuable, les classements, snapshots, divisions, départages et qualifications testés.

### Phase 6 — Lives, votes et cadeaux : non commencé

Restent la sélection des couples, la confirmation admin, les votes anti-doublon et anti-fraude, la clôture, les cadeaux et la ventilation financière.

### Phase 7 — Finale : non commencé

Restent les outils jury, la normalisation 60/40, la gestion des dix finalistes, les budgets, consentements, audit et répétition opérationnelle.

### Phase 8 — Audit final et lancement : non commencé

Restent les tests E2E complets, sécurité, charge, monitoring, sauvegardes/restauration, staging/production et recette complète.

### Phase 9 — Applications natives : hors V1

La PWA est le client initial. Les applications Android/iOS seront engagées après financement et réutiliseront la même API et les mêmes règles serveur.

## Écarts frontend connus

- Les sections publiques et ancres de navigation listées dans `docs/RECETTE_VISUELLE.md` ne sont pas toutes implémentées.
- Les écrans Messages, Défis, Événements, Classement, Abonnement et Paramètres sont encore des modules en préparation dans l'espace réel.
- Les profils, présentateurs et visuels définitifs doivent être fournis ou validés.
- L'aide d'installation iOS (« Partager → Sur l'écran d'accueil ») reste à finaliser.
- La validation responsive et Lighthouse en navigateur réel n'est pas attestée par la CI.
- Le refresh token est HttpOnly ; l'access token reste en mémoire. Le mécanisme Web Locks coordonne les renouvellements simultanés sur les navigateurs qui le prennent en charge.

## Accès externes à préparer

Voir [`ACCESS_REQUIREMENTS.md`](ACCESS_REQUIREMENTS.md). Aucun secret ne doit être transmis dans une conversation ni commité. Le premier choix externe à faire sera le fournisseur SMS ; CamPay/Maviance seront requis avant le sprint paiements.

## Règles de livraison

1. Une branche par sprint, créée depuis le dernier `main` validé.
2. Un périmètre borné avec critères d'acceptation et tests avant développement.
3. Exécuter les contrôles disponibles ; une CI verte ne remplace pas les tests manuels requis.
4. Mettre à jour ce document et la roadmap avec les preuves réellement obtenues.
5. Pousser le sprint sur sa branche, ouvrir une PR et attendre les contrôles avant intégration.
6. Ne jamais déclarer un fournisseur, une fonction financière ou un parcours de production actif sans intégration et vérification réelles.

## Prochain chantier recommandé

**Sprint 20 — Profil, préférences et questionnaire.** Construire les écrans de profil détaillé, photos, attentes et questionnaire privé, puis connecter ces données à l'API avec contrôle de confidentialité. Le moteur de matching ne démarrera qu'après validation des données et règles du questionnaire.
