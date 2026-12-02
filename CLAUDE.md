# CLAUDE.md — Blind Date Live

PWA camerounaise de rencontres, jeux et lives (FCFA, fuseau `Africa/Douala`). Dépôt : monorepo npm.
Sources de vérité : `docs/cahier-technique.md` (sections numérotées 0 à 30), `docs/CAHIER_DES_CHARGES.md`
(règles métier V3) et `design/template-ui.png` (maquette), `design/logo-bdl.png` (logo).
En cas de divergence : règles V3 = comportement ; maquette = apparence (§0).

## Protocole de travail (obligatoire)

1. Lire `PROGRESS.md`, puis **seulement** les sections indiquées par l'étape, avec `sed -n 'début,finp'`
   (ne jamais ouvrir un cahier en entier).
2. Une étape à la fois. Ne pas ouvrir l'étape suivante sans le « go » de l'utilisateur.
3. Si l'étape est déjà implémentée et conforme au cahier : le dire, ne rien changer, cocher l'étape
   dans `PROGRESS.md`. Sinon, compléter **seulement** l'écart (voir `docs/ECARTS.md`).
4. Ne rien réécrire hors périmètre ; ne supprimer ni réécrire un fichier sans l'avoir analysé.
5. Ne jamais ajouter de dossier `artifacts/` au dépôt.
6. Mettre à jour `PROGRESS.md` (état de l'étape) et, si une preuve change, `docs/IMPLEMENTATION_STATUS.md`.
7. Ne jamais supposer en silence : en cas de doute (règle métier, valeur, périmètre), poser la question.
8. Fin d'étape : donner la liste des **fichiers modifiés** et le **message de commit** (Conventional
   Commits), plus la branche et le hash après push. Compte rendu court.
9. Branche par étape : `feat/sprint-XX-nom` ; push à chaque étape ; jamais de commit direct sur `main`.

## Stack

| Couche    | Technologie                                                                              |
| --------- | ---------------------------------------------------------------------------------------- |
| Frontend  | `apps/web` : React 19, TypeScript strict, Vite 8, Tailwind CSS 4, lucide-react (PWA)     |
| Tests web | Vitest, Testing Library, jsdom, axe-core (accessibilité, contraste, tokens)              |
| Backend   | `services/api` : NestJS 11, Prisma 6.19, PostgreSQL 16, JWT + refresh rotatif, Throttler |
| Infra     | Docker Compose (PostgreSQL, Redis 7, API) ; Node 22 (`.nvmrc`) ; CI GitHub Actions       |
| Cible §28 | + shadcn/ui, Framer Motion, TanStack Query, BullMQ, Socket.IO, S3, OpenAPI (voir ECARTS) |

Backend hors workspaces npm : le lancer avec `--prefix services/api`.

## Commandes

```bash
npm ci                                  # dépendances du web (racine)
npm run format:check && npm run lint && npm run typecheck && npm test && npm run build
npm install --prefix services/api       # puis : prisma:generate, typecheck, test, build
npm run prisma:migrate:deploy --prefix services/api   # nécessite DATABASE_URL
npm run infra:up                        # PostgreSQL + Redis locaux (copier .env.example vers .env)
```

Avant chaque commit : `npm run format` (Prettier).

## Tokens visuels (`apps/web/src/styles/tokens.css`, source unique)

- Aucune couleur, aucun rayon, aucune ombre en dur hors de ce fichier (contrôlé par `tokens.test.ts`).
- Utiliser les utilitaires Tailwind générés : `bg-violet`, `text-ink`, `rounded-carte`, `shadow-doux`…
- Couleurs mesurées sur la maquette : `ink #14002b`, `violet #5f0392`, `violet-profond #50007a`,
  `violet-vif #6d0aa8`, `magenta #c71add`, `lavande #e4bdf6`, `surface #f6e4fe`, `tag #edd0fc`,
  `rose #fdcae6`, `succes #08c53d` / `succes-doux #cef1d2`, `erreur #d01160` / `erreur-doux #fdcde5`,
  `live #fc1d5f`, `or #f8d068`.
- Rayons : `bouton` 9999 px, `carte` 1,5 rem, `rond` 1,25 rem, `cadre` 2,5 rem.
- Typographie : Plus Jakarta Sans Variable. Cibles tactiles ≥ 44 px. Focus clavier visible.
- Animations coupées avec `prefers-reduced-motion`. Les valeurs « de départ » du §2.2 diffèrent des
  valeurs mesurées : voir E07 dans `docs/ECARTS.md`.

## Règles impératives (cahier §0)

- Livrer un produit réel : pas de bouton factice, d'alerte temporaire, de donnée codée en dur ni de
  simulation présentée comme réelle. Le mode démo reste limité au développement.
- Ne jamais inventer identifiants, secrets, clés API, prix fournisseurs, contrats ni validations
  légales : variables d'environnement et adaptateurs configurables.
- Intégration externe sans accès : livrer adaptateur, mode sandbox, écrans d'état et procédure ; la
  marquer non activable en production. Ne jamais supprimer silencieusement un module complexe.
- Chaque parcours fonctionne de bout en bout avant le suivant. Monolithe modulaire, pas de microservices.
- Tout état financier, compétitif, d'abonnement, de couple, de vote et de qualification est calculé et
  validé côté serveur, de façon atomique et idempotente. Le frontend n'est jamais source de vérité.
- Créer tests, migrations, seed de démonstration isolé, `.env.example`, scripts Docker, documentation.
- Aucun visuel de personne généré par IA ; photos licites, autorisations et crédits suivis.
- Ne pas déclarer le projet prêt pour la production avant recette, sécurité, paiement, sauvegarde et
  conformité validés.
- Montants en entiers FCFA ; dates en UTC ; périodes calculées en `Africa/Douala`.

## Routes cibles (cahier §6)

| Zone       | Routes                                                                                                                                                                                                                  |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Public     | `/`, `/decouvrir`, `/evenements`, `/classement`, `/reglement`, `/auth/inscription`, `/auth/connexion`                                                                                                                   |
| Onboarding | `/onboarding/profil` (authentifié)                                                                                                                                                                                      |
| Membre     | `/app`, `/app/matching`, `/app/profil/:id`, `/app/messages`, `/app/couple`, `/app/defis`, `/app/evenements`, `/app/classement`, `/app/abonnement`, `/app/cadeaux`, `/app/notifications`, `/app/parametres`, `/app/aide` |
| Interne    | `/admin/*` (rôle interne, audit, MFA recommandé)                                                                                                                                                                        |

- Visiteur non connecté sur route privée : redirection vers la connexion en conservant la destination.
- Célibataire sans paiement : découverte et abonnement seulement. Payé sans partenaire : « recherche en
  cours », délai restant, choix à 30 jours. Un seul abonnement actif dans un couple : accès aux données,
  mais plus d'éligibilité compétitive. Compte suspendu : page de statut et recours.
- État actuel : routage par hash (`#matching`) — écart E01 ; ne pas le refondre hors de son étape.

## Conventions

- TypeScript strict partout ; Prettier avant commit ; ESLint sans erreur.
- Règles métier (tarifs, barèmes XP/PCH/PCS, pondérations) testées ; versionnées quand elles changent.
- Commits Conventional Commits : `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`, `ci:`.
- Aucun secret dans Git : `.env` ignoré, seul `.env.example` est versionné.
- Images 4K de banques à licence commerciale claire, exportées AVIF/WebP, crédits listés.
- Fidélité pixel à la maquette ; états loading / empty / error / success / offline sur chaque écran.
- Nommage du code et des écrans en français, comme dans l'existant.
- Une CI verte ne remplace pas les tests manuels : consigner les preuves réelles dans
  `docs/IMPLEMENTATION_STATUS.md`.
