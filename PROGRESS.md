# PROGRESS — Blind Date Live

Mis à jour le 2 décembre 2026, sur `main` au commit `20aa177`. Les sections du cahier entre
parenthèses renvoient à `docs/cahier-technique.md`. Les écarts (E01…E23) sont détaillés dans
`docs/ECARTS.md`. États : **fait**, **partiel**, **à faire**. Une étape ne passe à « fait » qu'avec une
preuve (tests, CI, parcours vérifié) ; le protocole est dans `CLAUDE.md`.

Bilan : 6 faites, 19 partielles, 22 à faire (total 47).

## Phase 0 — Cadrage

| N°  | Étape                                                 | Cahier        | État    | Preuve ou reste à faire                                                                                                                 |
| --- | ----------------------------------------------------- | ------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Audit, CLAUDE.md, PROGRESS.md                         | 0, 2.2, 6, 26 | fait    | `docs/ECARTS.md`, `CLAUDE.md`, ce fichier. Frontend rejoué en local ; backend prouvé par la CI.                                         |
| 2   | Socle monorepo, Docker, .env.example, health, Swagger | 3, 5, 25      | partiel | Monorepo, Compose (PostgreSQL, Redis, API), `.env.example`, `/api/v1/health`. Manque Swagger/OpenAPI et Dockerfile web (E08, E10, E11). |
| 3   | Design system, /dev/ui, registre d'assets             | 2, 7.12       | partiel | Tokens, composants, galerie `#galerie`, tests accessibilité et contraste. Registre `CREDITS.md` absent (E12, E07).                      |

## Phase 1 — Socle et identité

| N°  | Étape                                                     | Cahier   | État    | Preuve ou reste à faire                                                                                              |
| --- | --------------------------------------------------------- | -------- | ------- | -------------------------------------------------------------------------------------------------------------------- |
| 4   | Landing                                                   | 7.1      | partiel | Hero desktop et mobile, tests. Ancres de navigation sans cible (E02).                                                |
| 5   | Backend Identity, OTP sandbox, 18-30 ans, sessions, rôles | 8, 9, 18 | partiel | OTP, sessions rotatives, RBAC, tests HTTP. Borne des 30 ans absente (E22) ; SMS réel non branché (E17).              |
| 6   | Écrans inscription, OTP, connexion                        | 8.1, 6.1 | partiel | `AuthFlowPage` et tests. Redirection sans conserver la destination (E04).                                            |
| 7   | Onboarding profil, photos S3, carte profil                | 7.4, 2.5 | partiel | Édition du profil et préférences privées. Photos et S3 absents (E08, E17) ; carte profil seulement en mode démo.     |
| 8   | Layout membre, dashboard, PWA, service worker             | 7.2, 22  | partiel | `AppShell`, `MemberHome`, manifeste, `sw.js`, `offline.html`. Lighthouse et largeurs 320–1920 px non vérifiés (E17). |
| 9   | Back-office minimal, audit                                | 17       | partiel | Journal d'audit et API d'administration. Seule la console compétition a une interface (E06).                         |

## Phase 2 — Paiements

| N°  | Étape                                      | Cahier        | État    | Preuve ou reste à faire                     |
| --- | ------------------------------------------ | ------------- | ------- | ------------------------------------------- |
| 10  | Offres, commandes, abonnements             | 10, 11.1-11.3 | à faire | Module absent (E18).                        |
| 11  | Adaptateur CamPay sandbox, webhook, ledger | 11            | à faire | Module absent (E18).                        |
| 12  | Écran abonnement, remboursements           | 7.10, 11.4    | à faire | Écran « Module en préparation » (E03, E18). |

## Phase 3 — Matching

| N°  | Étape                                                    | Cahier   | État    | Preuve ou reste à faire                                                                                       |
| --- | -------------------------------------------------------- | -------- | ------- | ------------------------------------------------------------------------------------------------------------- |
| 13  | Questionnaire                                            | 7.3, 9.1 | fait    | Questionnaire versionné, écran et API d'administration. Banque officielle à publier par la Direction (E17).   |
| 14  | Score de compatibilité, propositions                     | 9.2      | fait    | Scoring déterministe, seuil 90 %, propositions sans doublon, `scoring.spec.ts`. Pondérations à publier (E17). |
| 15  | Accepter/Passer, formation du couple, recherche 30 jours | 9.3, 9.4 | partiel | Décisions réciproques et couple créé de façon atomique, testés. Délai de 30 jours absent (E23).               |

## Phase 4 — Espace couple

| N°  | Étape                                         | Cahier   | État    | Preuve ou reste à faire                                                                                          |
| --- | --------------------------------------------- | -------- | ------- | ---------------------------------------------------------------------------------------------------------------- |
| 16  | Messagerie backend Socket.IO                  | 12       | partiel | Messages texte REST persistants, accusés de lecture. Pas de Socket.IO : polling de 5 s (E08, E19).               |
| 17  | Écrans couple et messages                     | 7.5, 7.6 | partiel | `CouplePage` avec chat texte. Photos et vocaux absents (E19) ; `#messages` et `#couple` partagent l'écran (E03). |
| 18  | Notifications, Web Push, workers              | 21       | partiel | Notifications internes et écran. Web Push, workers et files BullMQ absents (E08, E19).                           |
| 19  | Blocage, signalement, dissolution, modération | 7.6, 23  | fait    | Tests HTTP de bout en bout. La revue des signalements se fait par API, sans écran (E06).                         |

## Phase 5 — Compétitions

| N°  | Étape                                                        | Cahier         | État    | Preuve ou reste à faire                                                                                            |
| --- | ------------------------------------------------------------ | -------------- | ------- | ------------------------------------------------------------------------------------------------------------------ |
| 20  | Défis backend et administration                              | 7.7, 13.1-13.2 | fait    | Saisons et défis versionnés, publication, console d'administration.                                                |
| 21  | Défis côté membre                                            | 7.7            | fait    | `CompetitionPage` : réponses privées des partenaires, progression.                                                 |
| 22  | Moteur XP/PCH/PCS                                            | 13.3-13.6      | partiel | Barèmes, registre append-only, specs unitaires. Aucun test HTTP ni recette REC (E20).                              |
| 23  | Classements, divisions, départage                            | 13.7-13.8      | partiel | Classements, divisions et départages livrés. Cas de frontière de semaine et égalités de division à recetter (E20). |
| 24  | Écrans classement                                            | 7.8            | partiel | Classement hebdomadaire et division actuelle. Autres classements (saison, VIP) non affichés.                       |
| 25  | Éligibilité live, qualification finale, simulation de saison | 13.9-13.10     | à faire | Dépend des abonnements (étapes 10–12) ; aucune simulation de saison (E20).                                         |

## Phase 6 — Lives, cadeaux, influenceurs

| N°  | Étape                                            | Cahier     | État    | Preuve ou reste à faire                |
| --- | ------------------------------------------------ | ---------- | ------- | -------------------------------------- |
| 26  | Événements et lives backend                      | 14.1-14.2  | à faire | Non commencé (E21).                    |
| 27  | Écrans événements, bannière live                 | 7.9        | à faire | Écran « Module en préparation » (E03). |
| 28  | Votes backend anti-fraude                        | 14.3       | à faire | Non commencé (E21).                    |
| 29  | Écran de vote                                    | 14.3       | à faire | Non commencé (E21).                    |
| 30  | Cadeaux backend 70/20/10                         | 15         | à faire | Non commencé (E21).                    |
| 31  | Écrans cadeaux                                   | 7.11       | à faire | Route `/app/cadeaux` absente (E03).    |
| 32  | Influenceurs backend 15/18/20 %                  | 16         | à faire | Non commencé (E21).                    |
| 33  | Tableau de bord influenceur et commissions admin | 16, 17     | à faire | Non commencé (E21).                    |
| 34  | Finance : rapprochement, double approbation      | 11.5, 17.1 | à faire | Dépend de l'étape 11.                  |

## Phase 7 — Finale

| N°  | Étape                                   | Cahier     | État    | Preuve ou reste à faire                                                         |
| --- | --------------------------------------- | ---------- | ------- | ------------------------------------------------------------------------------- |
| 35  | Jury et normalisation                   | 14.4       | à faire | Non commencé (E21).                                                             |
| 36  | Finale 10 couples, 60/40                | 14.4, 14.5 | à faire | Non commencé (E21).                                                             |
| 37  | Récompenses, budget, sécurité événement | 14.6       | à faire | Non commencé (E21).                                                             |
| 38  | Back-office complet                     | 17         | partiel | Console compétition seule ; questionnaire, scoring et modération par API (E06). |

## Phases 8-9 — Préproduction et production

| N°  | Étape                                 | Cahier   | État    | Preuve ou reste à faire                                                                                                     |
| --- | ------------------------------------- | -------- | ------- | --------------------------------------------------------------------------------------------------------------------------- |
| 39  | E2E REC-01 à REC-10                   | 24.2     | à faire | Tests HTTP d'identité, matching et couple existent, hors recettes REC ; aucun E2E navigateur (E10).                         |
| 40  | Audit sécurité                        | 23       | à faire | Non commencé.                                                                                                               |
| 41  | Correction des failles                | 23       | à faire | Dépend de l'étape 40.                                                                                                       |
| 42  | Performance, accessibilité, PWA       | 22       | partiel | Tests axe et contraste. Lighthouse sur appareils modestes non fait (E17).                                                   |
| 43  | CI/CD et hook Prettier                | 25.2     | partiel | CI GitHub (format, lint, typecheck, tests, build). Ni déploiement continu ni hook Prettier ; lockfile backend absent (E11). |
| 44  | Environnements, monitoring, logs      | 25       | à faire | Seul `/api/v1/health` existe.                                                                                               |
| 45  | Sauvegardes et restauration           | 25.3     | à faire | Non commencé.                                                                                                               |
| 46  | Recette finale DoD                    | 24.3, 27 | à faire | Dépend des étapes précédentes.                                                                                              |
| 47  | Éléments non activables en production | 29       | partiel | `ACCESS_REQUIREMENTS.md` et `INTEGRATIONS_A_FOURNIR.md`. Liste formelle (motif, dépendance, responsable) à produire.        |

## Prochaine étape recommandée

Terminer les étapes 22 à 24 (tests HTTP et recettes de la compétition), puis ouvrir les étapes 10 à 12
(paiements), qui débloquent les étapes 25 et 34 et les états d'accès du §6.1. Corriger l'étape 5
(borne des 30 ans, E22) est court et à traiter en premier.
