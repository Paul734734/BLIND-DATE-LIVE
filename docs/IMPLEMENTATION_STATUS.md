# État de réalisation

Dernière revue : 30 novembre 2026. Les statuts décrivent le dépôt local audité, pas une promesse de disponibilité en production.

| Phase                  | Statut       | Éléments présents                                                                              | Travail restant / preuve de sortie                                                                                                |
| ---------------------- | ------------ | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| 0 — Audit et cadrage   | En cours     | Audit local, architecture cible, roadmap et état initial documentés.                           | DOCX V3 à comparer ; refs GitHub non vérifiées pour cause DNS.                                                                    |
| 1 — Socle et identité  | Partiel      | Monorepo, PWA élémentaire, landing initiale, logo/tokens, Compose Postgres/Redis, CI frontend. | Landing complète et fidèle, design system unifié, responsive vérifié, API, migrations, auth, profils, rôles, back-office initial. |
| 2 — Paiements          | Non commencé | Tarifs/règles documentés dans le CDC.                                                          | Commandes, adaptateurs CamPay/Maviance, webhook vérifié, idempotence, registre, remboursements et tests fournisseur.              |
| 3 — Matching           | Non commencé | Règles documentées dans le CDC.                                                                | Questionnaire privé, moteur déterministe versionné, propositions et formation atomique du couple.                                 |
| 4 — Espace couple      | Non commencé | Maquette de référence disponible.                                                              | Dissolution, chat/WebSocket, médias privés, blocage, signalement et notifications.                                                |
| 5 — Compétitions       | Non commencé | Formules XP/PCH/PCS et recette listées dans le CDC.                                            | Défis versionnés, ledger append-only, classements, divisions, départages et qualifications testés.                                |
| 6 — Lives et cadeaux   | Non commencé | Règles et cadence documentées.                                                                 | Sélection de six couples, votes anti-doublon, cadeaux/ventilation et influenceurs.                                                |
| 7 — Finale             | Non commencé | Règles 10 couples, 7 jours, jury/public 60/40 dans le CDC.                                     | Outils d’administration, normalisation, budget, sécurité, consentements et audit.                                                 |
| 8 — Lancement          | Non commencé | Workflow CI frontend seulement.                                                                | Tests complets, sécurité/charge, monitoring, backup/restore, staging/production et recette.                                       |
| 9 — Préparation mobile | Non commencé | Le produit initial est une PWA ; architecture cible réutilisable documentée.                   | Après financement et priorisation, consommateurs natifs de la même API/règles.                                                    |

## Preuves exécutées lors de l’audit

- `npm test` : 3/3 tests réussis (un seul fichier, tests de landing/menu).
- `npm run lint` : réussite.
- `npm run typecheck` : réussite.
- `npm run build` : réussite.
- `git ls-remote --heads origin` : échec de résolution DNS ; aucun état distant récent ni push vérifié.

Pas de tests API, base de données, migration, sécurité, paiement, scoring, charge, navigateur mobile ou PWA exécutés : ces composants n’existent pas encore dans le dépôt.

## Fichiers locaux non suivis préexistants

Au début de l’audit, ces six fichiers étaient non suivis et n’ont pas été modifiés ni ajoutés :

- `apps/web/src/components/Hero.tsx`
- `apps/web/src/components/Navbar.tsx`
- `apps/web/src/components/StatsBar.tsx`
- `apps/web/src/components/hero.css`
- `apps/web/src/components/navbar.css`
- `apps/web/src/components/statsbar.css`

Ils ne sont pas montés dans `App` et contiennent des chemins d’assets et liens à vérifier avant usage.
