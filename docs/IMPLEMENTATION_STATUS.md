# État de réalisation

Dernière revue : 1er décembre 2026.

## Synthèse

- Sprints 01 à 16 : socle frontend et design system intégrés dans `main`.
- Sprint 17 : API NestJS/Prisma/PostgreSQL et CI backend intégrés.
- Sprint 18 : OTP, contrôle 18+, consentements, sessions sécurisées et RBAC intégrés.
- Sprint 19 : inscription/connexion PWA connectées à l'API.
- Sprint 20 : profils membres et préférences privées.
- Sprint 21 : questionnaire adaptatif versionné et réponses privées.
- Sprint 22 : moteur de scoring déterministe, propositions réciproques et formation du couple en cours sur `sprint/22-matching-engine`.

**BLIND DATE LIVE n'est pas prêt pour une ouverture publique.** Les fournisseurs SMS et paiement ne sont pas connectés. La banque officielle de questions et les pondérations de matching doivent être publiées par la Direction. Les modules couple, chat, défis, classements, lives, cadeaux, finale et administration visuelle restent à développer.

## Phase 0 — Audit et cadrage : partiel

Présent : cahier des charges Markdown, DCT transmis, maquette, architecture, roadmap et audit initial.

Restant : comparer toute version DOCX de référence si elle est fournie ; finaliser les décisions produit et juridiques encore ouvertes.

## Phase 1 — Socle, PWA et identité : en cours

Présent : monorepo, design system, landing, navigation, API, PostgreSQL, Redis, migrations, CI, OTP, sessions, contrôle 18+, RBAC, profils, préférences privées, questionnaire adaptatif et écrans PWA d'inscription, profil et matching.

Restant : raccordement des autres écrans membres, interface admin/support, médias privés, parcours navigateur, installation/offline réel, responsive 320–1920 px, Lighthouse et tests sur appareils modestes.

## Phase 2 — Paiements : non commencé

Restent les offres, commandes, adaptateurs CamPay/Maviance, webhooks authentifiés, idempotence, registre financier append-only, remboursements, rapprochement et tests sandbox officiels. Aucun paiement ne sera activé depuis le navigateur.

## Phase 3 — Matching : en cours, sprint 22

Présent sur la branche de travail : scoring déterministe versionné, seuil cible de 90 %, pondérations configurables et auditables, exclusions explicites, propositions privées, acceptation/refus et formation du couple après double consentement. Les pondérations ne sont pas inventées : elles doivent être publiées par Direction.

Restant : CI et recette complète, vérification de concurrence et de confidentialité, interface d'administration visuelle du scoring, notifications et cycle de dissolution du couple.

## Phase 4 — Espace couple

À développer : profil couple, durée/éligibilité, invitations et dissolution, chat privé, médias, blocage, signalement, notifications et archivage.

## Phase 5 — Compétitions

À développer : défis versionnés, barèmes, évaluations serveur, ledger XP/PCH/PCS, classements, snapshots, divisions, départages et qualifications.

## Phase 6 — Lives, votes et cadeaux

À développer : sélection des couples, votes anti-doublon/fraude, clôture, cadeaux et ventilation financière.

## Phase 7 — Finale

À développer : dix couples, jury, normalisation 60/40, vote public, budgets, consentements et audit.

## Phase 8 — Audit et lancement

À développer : tests E2E, sécurité, charge, monitoring, sauvegardes/restauration, staging/production et recette complète.

## Phase 9 — Applications natives

Hors V1 : Android/iOS après financement, sur la même API et les mêmes règles métier.

## Accès externes

Les intégrations SMS, paiements, stockage média, push et hébergement seront raccordées dans le chantier final. Aucun secret ne doit être transmis dans une conversation ni commité. Les adaptateurs et contrats internes seront préparés avant réception des clés.

## Règles de livraison

1. Une branche par sprint depuis le dernier `main`.
2. Aucun changement de règle métier sans version et test.
3. CI et contrôles réels avant PR.
4. Mise à jour de cet état avec preuves.
5. Pas de revendication d'intégration externe sans vérification réelle.

## Prochain chantier

Après validation du sprint 22 : sprint 23 — cycle de vie du couple et messagerie privée, en commençant par le modèle de couple, l'accès bilatéral, l'archivage, le blocage et le signalement avant le temps réel et les médias.
