# État de réalisation

Dernière revue : 1er décembre 2026.

## Synthèse

Les sprints 01 à 16 du socle frontend sont intégrés dans `main`. La PWA possède une identité visuelle, une landing initiale, des composants de design system, des écrans de démonstration et une base de navigation responsive.

Le sprint 17 (PR #10) est fusionné dans `main` : service NestJS, Prisma/PostgreSQL, migration initiale, endpoint de santé, protections HTTP de base, Docker Compose et CI backend. La CI frontend et backend de ce sprint a réussi.

Le sprint 18 est en cours sur `sprint/18-authentication` : OTP, sessions, profil initial, contrôle d'âge et consentements. Il n'est pas déclaré terminé avant exécution des contrôles CI.

**La plateforme n'est pas encore exploitable comme service de rencontres en production.** Les paiements, matching, messagerie, compétitions, lives, cadeaux et administration métier restent à développer.

## État par phase

### Phase 0 — Audit et cadrage : partiel
Présent : CDC Markdown, DCT transmis, maquette, architecture, roadmap et audit initial. Les décisions juridiques, les fournisseurs et plusieurs éléments d'exploitation restent à valider.

### Phase 1 — Socle et identité : en cours
Présent : monorepo npm, PWA React/TypeScript, identité visuelle, écrans de démonstration, PostgreSQL, Redis, CI frontend, API NestJS, Prisma, migration initiale et CI backend.
Sprint 18 ajoute le flux OTP, les sessions avec cookie HttpOnly, le profil initial, le contrôle 18+ et les consentements versionnés. L'envoi SMS réel n'est pas connecté.
Restant : recette HTTP/E2E, intégration frontend-auth, vérification visuelle 320–1920 px, sections publiques et écrans membres incomplets, gestion des rôles métier et back-office.

### Phase 2 — Paiements : non commencé
Restent les commandes, adaptateurs CamPay/Maviance, webhooks authentifiés, idempotence, registre financier append-only, remboursements, rapprochement et tests sandbox officiels.

### Phase 3 — Matching : non commencé
Restent le questionnaire privé, le moteur déterministe versionné, les filtres mutuels, propositions, refus, cooldowns et formation atomique du couple.

### Phase 4 — Espace couple : maquettes et démo seulement
Restent les invitations/dissolution, chat temps réel, médias privés, blocage, signalement, notifications et contrôles d'accès.

### Phase 5 — Compétitions : non commencé
Restent les défis versionnés, l'auto-évaluation serveur, le ledger XP/PCH/PCS, classements, snapshots, divisions, départages et qualifications.

### Phase 6 — Lives, votes et cadeaux : non commencé
Restent la sélection des couples, votes anti-doublon/anti-fraude, clôture, cadeaux et ventilation financière.

### Phase 7 — Finale : non commencé
Restent les outils jury, normalisation 60/40, gestion des finalistes, budgets, consentements, audit et répétition opérationnelle.

### Phase 8 — Audit final et lancement : non commencé
Restent les tests E2E, sécurité, charge, monitoring, sauvegardes/restauration, staging/production et recette complète.

### Phase 9 — Applications natives : hors V1
La PWA est le client initial. Android/iOS viendront après financement et réutiliseront la même API et les mêmes règles serveur.

## Preuves vérifiées

- PR #10, sprint 17, fusionnée dans `main` au commit `cb21e7d`.
- La PR #10 indique frontend et backend CI réussis, migration PostgreSQL appliquée, 6 tests backend et build NestJS réussis.
- La CI ne prouve pas un déploiement, un build de conteneur API ni un parcours navigateur complet.
- Les écrans de démonstration utilisent encore des données locales ; ils ne constituent pas des parcours connectés à l'API.
- Le fournisseur SMS, les comptes marchands Mobile Money et le stockage objet ne sont pas configurés.

## Règles de livraison

1. Une branche par sprint, créée depuis le dernier `main` validé.
2. Un périmètre borné avec critères d'acceptation et tests avant développement.
3. Exécuter les contrôles disponibles ; une CI verte ne remplace pas les tests manuels requis.
4. Mettre à jour cet état et la roadmap avec les preuves réellement obtenues.
5. Pousser le sprint sur sa branche, ouvrir une PR et attendre les contrôles avant intégration.
6. Ne jamais déclarer un fournisseur ou une fonction financière active sans intégration et vérification réelles.

## Prochain chantier après le sprint 18

Sprint 19 — profils et préférences de matching : profil public/privé, photos et médias avec stockage privé, préférences, questionnaire confidentiel et consentements associés. Les règles détaillées du questionnaire doivent être prises directement du cahier des charges.
