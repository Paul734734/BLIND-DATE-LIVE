# Sprint 18 — Identité et authentification

## Référence fonctionnelle

Le DCT §8 exige un numéro normalisé E.164, un OTP court avec limites de tentatives et anti-spam, aucune journalisation du code, un contrôle 18+, des consentements, des access tokens courts, des refresh tokens rotatifs et des révocations de session. Les rôles doivent être contrôlés côté serveur.

## Livrables

- Adaptateur OTP injectable et fournisseur local réservé à development/test.
- Demande et vérification OTP, expiration, compteur de tentatives, cooldown et quota journalier.
- Ticket d'inscription à usage unique après vérification du téléphone.
- Inscription avec contrôle d'âge adulte, acceptation des conditions et confidentialité.
- Sessions persistées, access JWT court et refresh token opaque rotatif dans cookie HttpOnly.
- Détection de réutilisation d'un ancien refresh token et révocation de sa famille de sessions.
- Déconnexion, liste et révocation des sessions.
- Guards JWT/RBAC et décorateurs Public, CurrentUser et Roles.
- Contrôle d'origine autorisée pour le renouvellement de session.
- Audit des événements d'authentification sans code OTP ni numéro en clair dans les références de log.

## Paramètres provisoires à valider

Le DCT demande des durées courtes et des limites, sans fixer toutes les valeurs. Les valeurs de développement sont configurables et restent provisoires : OTP 300 secondes, 5 tentatives, cooldown 60 secondes, quota 5 demandes par jour, ticket d'inscription 600 secondes, access token 600 secondes, refresh token 30 jours. Elles devront être confirmées avant le gel de production.

## Critères de sortie

- [x] Migration d'identité appliquée sur PostgreSQL vierge en CI.
- [x] Tests OTP, normalisation E.164, contrôle d'âge, sessions et révocation réussis.
- [x] Typecheck et build API réussis.
- [x] Endpoints testés en HTTP sur une base PostgreSQL de test.
- [x] Aucun code OTP ni refresh token en clair persisté ou journalisé.
- [x] Le démarrage en production est bloqué tant qu'un fournisseur SMS réel n'est pas configuré.
- [x] CI frontend et backend réussie.

## Preuves

19 tests unitaires et HTTP passent dans GitHub Actions. Les scénarios couvrent l'inscription adulte, le blocage des mineurs, le hash OTP, le ticket d'inscription, la protection des routes, la rotation/réutilisation des refresh tokens et la déconnexion.

## Limites explicites

Le fournisseur SMS n'est pas sélectionné : le mode local accepte le code configuré et n'envoie aucun SMS. La vérification d'identité renforcée, les permissions fines par action, les écrans PWA d'inscription/connexion, les tests navigateur et le build d'image Docker restent à livrer.
