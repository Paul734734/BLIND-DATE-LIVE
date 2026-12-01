# État de réalisation

Dernière revue distante : 1er décembre 2026, après intégration du sprint 16 sur `main`.
Référence auditée : commit `3ded0afb587c463bfb7fd104c2bff9149202af2b`.

Ce document distingue les éléments présents dans le dépôt des fonctions réellement opérationnelles
en production.

## Synthèse

Les sprints 01 à 16 du socle frontend sont intégrés dans `main`. La PWA possède une identité
visuelle, une landing initiale, des composants de design system, des écrans de démonstration et
des bases de navigation responsive. Le dernier workflow GitHub Actions de `main` est réussi.

**Le produit n'est pas encore exploitable comme plateforme de rencontres.** Aucun backend métier,
authentification réelle, base de données applicative, paiement, matching, messagerie connectée,
compétition ou back-office n'est livré.

## État par phase

### Phase 0 — Audit et cadrage : partiel

Présent : CDC Markdown, DCT transmis, maquette, architecture, roadmap et audit initial. Le dépôt
distant et les branches sont désormais vérifiés.

Restant : comparer toute version DOCX de référence si elle est fournie ; consigner les décisions
produit encore ouvertes et les dépendances externes.

### Phase 1 — Socle et identité : partiel avancé

Présent : monorepo npm, PWA React/TypeScript, logo, tokens, composants, landing, écrans
Matching/Profil/Couple de démonstration, responsive de base, Compose PostgreSQL/Redis et CI
frontend.

Restant : finaliser les sections publiques et les routes absentes sans inventer leur design ;
valider visuellement aux largeurs 320–1920 px ; ajouter API NestJS, migrations, authentification
OTP, profils, rôles et back-office initial.

### Phase 2 — Paiements : non commencé

Les tarifs et règles sont documentés. Restent les commandes, adaptateurs CamPay/Maviance,
webhooks authentifiés, idempotence, registre append-only, remboursements, rapprochement et tests
sandbox officiels.

### Phase 3 — Matching : non commencé

Les règles et le modèle de compatibilité sont documentés. Restent le questionnaire privé, le
moteur déterministe versionné, les filtres mutuels, propositions, cooldowns et formation atomique
du couple.

### Phase 4 — Espace couple : maquettes et démo seulement

Premiers composants et écran Couple avec données de démonstration présents. Restent la persistance,
les invitations et dissolution, le chat temps réel, les médias privés, le blocage, le signalement,
les notifications et les contrôles d'accès.

### Phase 5 — Compétitions : non commencé

Les formules XP/PCH/PCS et les règles sont décrites dans le CDC/DCT. Restent les défis versionnés,
l'auto-évaluation serveur, le ledger immuable, les classements, snapshots, divisions, départages
et qualifications testés.

### Phase 6 — Lives, votes et cadeaux : non commencé

Les règles sont documentées. Restent la sélection des six couples, la confirmation admin, les votes
anti-doublon et anti-fraude, la clôture, les cadeaux et la ventilation financière.

### Phase 7 — Finale : non commencé

Les règles de finale sont documentées. Restent les outils jury, la normalisation 60/40, la gestion
des dix finalistes, les budgets, consentements, audit et répétition opérationnelle.

### Phase 8 — Audit final et lancement : non commencé

La CI frontend existe. Restent les tests E2E, sécurité, charge, monitoring, sauvegardes/restauration,
staging/production et recette complète.

### Phase 9 — Applications natives : hors V1

La PWA est le client initial. Les applications Android/iOS seront engagées après financement et
réutiliseront la même API et les mêmes règles serveur.

## Preuves vérifiées sur GitHub

- `main` pointe sur `3ded0afb587c463bfb7fd104c2bff9149202af2b`, issu de la fusion du sprint 16.
- Le workflow CI du commit `3ded0afb` est terminé avec la conclusion `success`.
- La recette du sprint 16 consigne 141 tests réussis, `typecheck`, `lint` et `build` réussis,
  ainsi que 0 violation axe-core sur les écrans testés.
- La recette visuelle précise que les captures comparatives aux largeurs 320, 768 et 1280 px,
  Lighthouse, l'installation réelle et le mode hors ligne réel restent à vérifier manuellement.
- Le dépôt contient PostgreSQL 16 et Redis 7 dans Docker Compose, mais aucune application
  `apps/api`, aucun schéma/migration métier et aucun client admin.
- Les écrans connectés visibles dans le frontend utilisent encore des données de démonstration ;
  ils ne constituent pas des parcours utilisateurs reliés à un serveur.
- Un pull request distinct (`#2`, branche `feat/ma-branche`) reste ouvert. Il n'a pas été
  fusionné ni modifié dans cette revue.

## Écarts frontend encore connus

- Les sections publiques et ancres de navigation listées dans `docs/RECETTE_VISUELLE.md` ne sont
  pas toutes implémentées.
- Les écrans Messages, Défis, Événements, Classement, Abonnement et Paramètres restent à construire
  et à faire valider sur la base de maquettes approuvées.
- Les visuels de couple, présentateur et profils finaux restent à fournir ; certaines illustrations
  actuelles sont des approximations SVG.
- L'aide d'installation iOS (« Partager → Sur l'écran d'accueil ») reste à faire.
- La validation responsive et Lighthouse en navigateur réel n'est pas attestée par la CI actuelle.

## Règles de livraison

1. Une branche par sprint, créée depuis le dernier `main` validé.
2. Un périmètre borné avec critères d'acceptation et tests avant développement.
3. Exécuter les contrôles disponibles ; une CI verte ne remplace pas les tests manuels requis.
4. Mettre à jour ce document et la roadmap avec les preuves réellement obtenues.
5. Pousser le sprint sur sa branche, ouvrir une PR et attendre les contrôles avant intégration.
6. Ne jamais déclarer un fournisseur, une fonction financière ou un parcours de production actif
   sans intégration et vérification réelles.

## Prochain chantier recommandé

**Sprint 17 — fondations backend et contrat d'API.** Avant les paiements ou le matching, créer
l'application NestJS, les conventions de configuration/validation/erreurs, le health check, le
socle Prisma/PostgreSQL et les migrations initiales, avec tests d'intégration. Garder les
adaptateurs SMS et paiement en mode mock uniquement dans les environnements de test. Ne pas
commencer le sprint 18 avant la réussite des critères du sprint 17.
