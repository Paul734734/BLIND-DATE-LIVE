# PROGRESS — Blind Date Live

Mis à jour le 2 décembre 2026, sur `main` au commit `20aa177`. Les sections du cahier entre
parenthèses renvoient à `docs/cahier-technique.md`. Les écarts (E01…E23) sont détaillés dans
`docs/ECARTS.md`. États : **fait**, **partiel**, **à faire**. Une étape ne passe à « fait » qu'avec une
preuve (tests, CI, parcours vérifié) ; le protocole est dans `CLAUDE.md`.

Bilan : 4 faites, 21 partielles, 22 à faire (total 47). Étapes 2 à 9 et 13 à 25 revérifiées le 2 décembre 2026.

## Phase 0 — Cadrage

| N°  | Étape                                                 | Cahier        | État    | Preuve ou reste à faire                                                                                                                                                                              |
| --- | ----------------------------------------------------- | ------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Audit, CLAUDE.md, PROGRESS.md                         | 0, 2.2, 6, 26 | fait    | `docs/ECARTS.md`, `CLAUDE.md`, ce fichier. Frontend rejoué en local ; backend prouvé par la CI.                                                                                                      |
| 2   | Socle monorepo, Docker, .env.example, health, Swagger | 3, 5, 25      | partiel | Monorepo npm, Compose (PostgreSQL, Redis, API), `.env.example`, préfixe `/api/v1`, `health` avec 2 specs. Manque Swagger, Dockerfile web, pnpm/Turborepo (E08, E10, E11, E31).                       |
| 3   | Design system, /dev/ui, registre d'assets             | 2, 7.12       | partiel | Tokens contrôlés par `tokens.test.ts`, composants EmptyState, Spinner, Toast, OfflineBanner testés, galerie `#galerie`. Ni shadcn/Radix ni Framer Motion (E08) ; registre `CREDITS.md` absent (E12). |

## Phase 1 — Socle et identité

| N°  | Étape                                                     | Cahier   | État    | Preuve ou reste à faire                                                                                                                                                                                                             |
| --- | --------------------------------------------------------- | -------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4   | Landing                                                   | 7.1      | partiel | Slogan, CTA, hero desktop et mobile, cartes d'univers, tests. FAQ, footer légal et sections détaillées absents (E24) ; ancres mortes (E02).                                                                                         |
| 5   | Backend Identity, OTP sandbox, 18-30 ans, sessions, rôles | 8, 9, 18 | partiel | E.164, OTP haché HMAC, refresh rotatif en cookie HttpOnly, `AccountStatus`, RBAC (`roles.guard.ts`), tests HTTP d'identité. Borne des 30 ans absente (E22) ; révocation à la suspension absente (E25) ; SMS réel non branché (E17). |
| 6   | Écrans inscription, OTP, connexion                        | 8.1, 6.1 | partiel | `AuthFlowPage` (indicatif +237, date de naissance, conditions), 2 tests. Redirection sans destination (E04) ; routes en hash (E01).                                                                                                 |
| 7   | Onboarding profil, photos S3, carte profil                | 7.4, 2.5 | partiel | `MemberProfile` (bio, intérêts, valeurs, habitudes), ville, date de naissance, édition et préférences privées (test HTTP). Photos, galerie, S3, pseudonyme absents ; carte profil seulement en démo (E33, E08).                     |
| 8   | Layout membre, dashboard, PWA, service worker             | 7.2, 22  | partiel | `AppShell`, manifeste, icônes, `sw.js` (précache statique), `offline.html`, `InstallPrompt`, `OfflineBanner`. Dashboard réduit (E32) ; pas de code splitting par route (E34) ; Lighthouse non fait (E17).                           |
| 9   | Back-office minimal, audit                                | 17       | partiel | `AuditLog` écrit par auth, profils, matching, questionnaire et compétition ; 5 contrôleurs d'administration. Interface seulement pour la compétition (E06) ; audit non immuable en base (E35).                                      |

## Phase 2 — Paiements

| N°  | Étape                                      | Cahier        | État    | Preuve ou reste à faire                     |
| --- | ------------------------------------------ | ------------- | ------- | ------------------------------------------- |
| 10  | Offres, commandes, abonnements             | 10, 11.1-11.3 | à faire | Module absent (E18).                        |
| 11  | Adaptateur CamPay sandbox, webhook, ledger | 11            | à faire | Module absent (E18).                        |
| 12  | Écran abonnement, remboursements           | 7.10, 11.4    | à faire | Écran « Module en préparation » (E03, E18). |

## Phase 3 — Matching

| N°  | Étape                                                    | Cahier   | État    | Preuve ou reste à faire                                                                                                                                               |
| --- | -------------------------------------------------------- | -------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 13  | Questionnaire                                            | 7.3, 9.1 | fait    | Questionnaire versionné (`QuestionnaireVersion`), sauvegarde et reprise, écran et test UI, test HTTP (`auth.e2e-spec.ts`). Banque officielle à publier (E17).         |
| 14  | Score de compatibilité, propositions                     | 9.2      | fait    | Scoring déterministe 0–100, seuil 90 %, exclusions : `scoring.spec.ts` (4 tests) et tests HTTP du seuil et des exclusions.                                            |
| 15  | Accepter/Passer, formation du couple, recherche 30 jours | 9.3, 9.4 | partiel | Accepter/Passer (écran), formation du couple en transaction, test HTTP de la double acceptation. Pas d'expiration de proposition (E26) ni de délai de 30 jours (E23). |

## Phase 4 — Espace couple

| N°  | Étape                                         | Cahier   | État    | Preuve ou reste à faire                                                                                                                                               |
| --- | --------------------------------------------- | -------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 16  | Messagerie backend Socket.IO                  | 12       | partiel | Messages REST persistants, accusés de lecture, test HTTP. Polling de 5 s dans `CouplePage`, pas de Socket.IO (E08, E19). §12 non relu.                                |
| 17  | Écrans couple et messages                     | 7.5, 7.6 | partiel | `CouplePage` : conversation texte, blocage, dissolution. Hero, durée, streak, XP, raccourcis, abonnements, historique absents (E27) ; photos et vocaux absents (E19). |
| 18  | Notifications, Web Push, workers              | 21       | partiel | Modèle `Notification`, API et écran de lecture. Ni Web Push, ni FCM, ni workers BullMQ (E08, E19). §21 non relu.                                                      |
| 19  | Blocage, signalement, dissolution, modération | 7.6, 23  | fait    | Blocage, signalement, revue administrateur et dissolution couverts par le test HTTP (`auth.e2e-spec.ts`). Revue par API seulement (E06). §23 non relu.                |

## Phase 5 — Compétitions

| N°  | Étape                                                        | Cahier         | État    | Preuve ou reste à faire                                                                                                                                                                                             |
| --- | ------------------------------------------------------------ | -------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 20  | Défis backend et administration                              | 7.7, 13.1-13.2 | partiel | Saisons de 10 semaines, défis INDIVIDUAL/DUO/AI_SURPRISE, publication, console d'administration, 6 specs de service. Aucun test HTTP ni test de l'interface d'administration (E30) ; cadence du §13.1 non vérifiée. |
| 21  | Défis côté membre                                            | 7.7            | partiel | `CompetitionPage` : défis, réponses privées, progression. Aucun test frontend ni HTTP (E30).                                                                                                                        |
| 22  | Moteur XP/PCH/PCS                                            | 13.3-13.6      | partiel | Barèmes XP/PCH, ×2 et bonus hebdomadaire conformes (`competition-rules.ts`, `competition-rules.spec.ts`). Aucun test HTTP ni recette REC (E20, E30) ; XP du défi principal à confirmer (E36).                       |
| 23  | Classements, divisions, départage                            | 13.7-13.8      | partiel | Classements hebdomadaire et saison, divisions (20 %, 10 %, seuils 5 et 10), cycle de 14 jours, ordre de départage testé. 6e critère absent (E29) ; divisions et classements sans test (E30).                        |
| 24  | Écrans classement                                            | 7.8            | partiel | Classement hebdomadaire et division actuelle. Onglets Saison, Divisions, VIP, filtres, date de mise à jour et règles de départage absents (E28).                                                                    |
| 25  | Éligibilité live, qualification finale, simulation de saison | 13.9-13.10     | à faire | Aucun modèle de qualification ni d'éligibilité live (seule l'éligibilité de division existe). Dépend des abonnements (étapes 10–12).                                                                                |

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

## Point d'arrêt — 2 décembre 2026

**Ce qui marche**

- Frontend : format, lint, typecheck, 148 tests et build passent en local.
- Backend : CI GitHub verte sur `main` (run 46826421096) ; non rejoué en local, le proxy bloque les moteurs Prisma.
- Parcours livrés : identité (OTP, sessions, rôles), profil et préférences, questionnaire, scoring à 90 %, couple avec chat texte, blocage et dissolution, moteur de compétition avec classement hebdomadaire.

**Ce qui est cassé ou manquant**

- Aucun test en échec, aucune erreur de build.
- Écarts bloquants : E22 (borne des 30 ans), E01 et E02 (routes en hash, ancres mortes), E18 (paiements non commencés).
- Étapes 20 et 21 repassées en « partiel » : implémentées mais sans test HTTP ni test d'interface (E30).

**Prochaine action** (sur ton « go ») : étape 5, ajouter la borne haute des 30 ans côté serveur avec son test (E22).

## Étapes à travailler, par priorité

1. Étape 5 — E22 (borne des 30 ans) et E25 (révocation de sessions) : règles métier, correctifs courts.
2. Étape 6, avec 4 — E01, E02, E04 : routes par chemins, redirection avec destination, ancres. Fondation des écrans suivants.
3. Étapes 22 et 23, avec 20 et 21 — E29, E30 : 6e critère de départage, tests HTTP et d'interface ; clôture du Sprint 24.
4. Étape 24 — E28 : onglets Saison, Divisions, VIP, filtres.
5. Étapes 10 à 12 — E18 : paiements ; débloquent 15 (E23), 25, 34 et les états d'accès du §6.1.
6. Étape 15 — E26 : expiration des propositions, puis délai de 30 jours.
7. Étapes 7, 8 et 17 — E33, E32, E27 : carte profil et photos, dashboard, espace couple.
8. Étape 9 — E06, E35 : interface d'administration, audit immuable.

À reporter : étapes 2 et 3 (finitions de socle), 16 et 18 (Socket.IO, Web Push).
