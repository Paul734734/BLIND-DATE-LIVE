# API Blind Date Live

Service NestJS de la plateforme. Les routes sont exposées sous le préfixe `/api/v1`.

## Développement local

Depuis la racine du monorepo :

1. Copier les variables racine : `cp .env.example .env` et remplacer les mots de passe.
2. Démarrer PostgreSQL et Redis : `docker compose up -d postgres redis`.
3. Copier `services/api/.env.example` vers `services/api/.env` et adapter les URLs.
4. Installer : `npm install --prefix services/api`.
5. Générer Prisma : `npm run prisma:generate --prefix services/api`.
6. Appliquer les migrations : `npm run prisma:migrate:deploy --prefix services/api`.
7. Lancer : `npm run start:dev --prefix services/api`.

Vérification : `GET http://localhost:3000/api/v1/health`.

## Contrôles

- `npm run typecheck --prefix services/api`
- `npm test --prefix services/api`
- `npm run build --prefix services/api`
- `npm run prisma:validate --prefix services/api`

## Sécurité et intégrations

Les secrets viennent de l'environnement et ne sont pas versionnés. L'API applique Helmet, CORS par liste d'origines, validation stricte des entrées et limitation globale du débit. Les rôles sont définis dans le schéma ; aucune permission métier n'est déclarée active avant le module d'identité/autorisation.

Les fournisseurs SMS et Mobile Money ne sont pas encore connectés. Aucun OTP ni paiement n'est simulé comme une opération réelle.
