# Conventions

## Git

- Branche `main` : toujours dans un état fonctionnel.
- Un commit (ou plus) par étape, message en [Conventional Commits](https://www.conventionalcommits.org/) :
  `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`, `ci:`.
- Aucun secret dans Git : `.env` est ignoré, seul `.env.example` est versionné.

## Code

- TypeScript strict partout, Prettier (`npm run format`) avant chaque commit.
- Les règles métier (tarifs, barèmes XP / PCH / PCS, pondérations) vivent dans `packages/` et sont
  testées ; le frontend n'est jamais la source de vérité d'un paiement, d'un score ou d'un vote.
- Dates stockées en UTC, calculs de période en `Africa/Douala`, montants en entiers FCFA.

## Images

- Visuels 4K issus de banques d'images publiques à licence commerciale claire (Unsplash, Pexels…).
- Chaque image est listée dans `apps/web/public/images/CREDITS.md` (auteur, source, licence).
- Export optimisé (AVIF / WebP, plusieurs tailles) ; l'original 4K n'est pas servi tel quel.
