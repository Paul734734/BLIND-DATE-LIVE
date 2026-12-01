# API Blind Date Live

Service NestJS de la plateforme. Les routes sont exposées sous le préfixe `/api/v1`.

## Développement local

Depuis la racine du monorepo :

1. Copier les variables racine : `cp .env.example .env`.
2. Remplacer les mots de passe et générer trois secrets distincts avec `openssl rand -hex 32` pour `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` et `OTP_HASH_SECRET`.
3. Démarrer les services : `docker compose up -d --build`.
4. L'API est disponible sur `http://localhost:3001`; santé : `GET /api/v1/health`.
5. Pour tester l'OTP local, le code configuré dans `OTP_DEV_CODE` (valeur d'exemple : `123456`) est accepté uniquement en environnement de développement/test.

## Authentification

- `POST /api/v1/auth/otp/request` : demande de code sur un numéro E.164.
- `POST /api/v1/auth/otp/verify` : vérifie le code; retourne une session ou un ticket d'inscription à usage unique.
- `POST /api/v1/auth/register` : complète l'inscription, vérifie l'âge adulte et les consentements.
- `POST /api/v1/auth/refresh` : renouvelle la session via cookie HttpOnly rotatif.
- `POST /api/v1/auth/logout` : révoque la session courante.
- `GET /api/v1/auth/me` : retourne le profil de session.
- `GET /api/v1/auth/sessions` et `DELETE /api/v1/auth/sessions/:id` : gestion des sessions.

Le refresh token est stocké dans un cookie HttpOnly, jamais dans localStorage. L'access token est retourné au client pour stockage en mémoire. Les codes OTP et refresh tokens sont stockés sous forme de HMAC; aucun code OTP n'est écrit dans les logs.

## Fournisseurs externes

Le fournisseur SMS n'est pas encore sélectionné. Le mode `development` ne transmet aucun SMS et n'est autorisé qu'en local/CI. L'application refuse volontairement de démarrer avec `NODE_ENV=production` tant qu'un adaptateur SMS réel n'est pas intégré. Ne jamais déployer le code OTP de développement.

## Contrôles

- `npm run prisma:generate --prefix services/api`
- `npm run prisma:validate --prefix services/api`
- `npm run prisma:migrate:deploy --prefix services/api`
- `npm run typecheck --prefix services/api`
- `npm test --prefix services/api`
- `npm run build --prefix services/api`
