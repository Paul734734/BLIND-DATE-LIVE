# API Blind Date Live

Service NestJS de la plateforme. Les routes sont exposées sous le préfixe `/api/v1`.

## Développement local

1. Copier les variables racine : `cp .env.example .env` et remplacer les mots de passe.
2. Démarrer PostgreSQL et Redis : `docker compose up -d postgres redis`.
3. Copier `services/api/.env.example` vers `services/api/.env` et adapter les URLs.
4. Installer : `npm install --prefix services/api`.
5. Générer Prisma : `npm run prisma:generate --prefix services/api`.
6. Appliquer les migrations : `npm run prisma:migrate:deploy --prefix services/api`.
7. Lancer : `npm run start:dev --prefix services/api`.

Vérification : `GET http://localhost:3000/api/v1/health`.

## Authentification — sprint 18

- `POST /api/v1/auth/otp/request` : demande un code à usage unique.
- `POST /api/v1/auth/otp/verify` : vérifie le code et ouvre une session.
- `POST /api/v1/auth/session/refresh` : renouvelle la session via cookie HttpOnly.
- `POST /api/v1/auth/profile` : complète le profil et exige 18 ans minimum et les consentements.
- `GET /api/v1/auth/me` : retourne le compte authentifié.
- `POST /api/v1/auth/logout` : révoque la session de renouvellement.

En local, `OTP_DELIVERY_MODE=console` affiche le code dans le terminal API. Ce mode est interdit en production. Aucun SMS réel n'est envoyé tant qu'un fournisseur n'a pas été choisi et intégré.

## Contrôles

- `npm run typecheck --prefix services/api`
- `npm test --prefix services/api`
- `npm run build --prefix services/api`
- `npm run prisma:validate --prefix services/api`

Les fournisseurs SMS et Mobile Money ne sont pas encore connectés.
