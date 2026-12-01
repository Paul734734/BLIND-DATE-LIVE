# Sprint 19 — Authentification et onboarding PWA

## Objectif

Connecter la PWA à l'API d'identité livrée au sprint 18 sans modifier la direction artistique, les tokens ou les composants de la maquette.

## Livrables

- Client HTTP centralisé avec `credentials: include`, gestion d'erreurs et en-tête Bearer.
- AuthProvider avec restauration de session par cookie HttpOnly et récupération du profil.
- Access token conservé uniquement en mémoire ; aucun token dans localStorage/sessionStorage.
- Verrou Web Locks autour du refresh pour coordonner les renouvellements simultanés sur les navigateurs compatibles.
- Écrans inscription/connexion par téléphone, saisie OTP et onboarding (prénom, date de naissance, ville, consentements).
- Ticket d'inscription conservé temporairement en sessionStorage, avec expiration et validation serveur.
- Redirection des routes membres non authentifiées vers la connexion.
- Espace membre initial avec téléphone et profil provenant de l'API, sans statistiques ni profils fictifs.
- Proxy Vite local vers l'API et configuration des origines CORS de développement.
- Tests du client API et des parcours de demande OTP/connexion.

## Critères de sortie

- [x] Écrans d'inscription, connexion, OTP et onboarding connectés à l'API.
- [x] Restauration de session via cookie HttpOnly.
- [x] Access token non persisté dans le navigateur.
- [x] Routes membres protégées côté interface, avec contrôle réel côté API.
- [x] Tests frontend, typecheck, lint et build réussis.
- [x] CI frontend et backend réussie.

## Preuves

- Frontend : 146 tests réussis, format, ESLint, TypeScript et build réussis.
- Backend : migration PostgreSQL, 19 tests unitaires/HTTP, typecheck et build réussis.
- Docker Compose : configuration validée par la CI.

## Limites explicites

- Le fournisseur SMS n'est pas sélectionné ; le mode local n'envoie aucun message et utilise le code de développement configuré.
- Les conditions générales et la politique de confidentialité doivent être finalisées et validées avant production.
- Le profil détaillé, les préférences, le questionnaire et les autres modules membres seront développés dans les sprints suivants.
- Les tests de navigateur réel, d'installation PWA, de mode hors ligne et de performance mobile restent à exécuter.
