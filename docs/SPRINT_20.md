# Sprint 20 — Profils membres et préférences privées

## Référence fonctionnelle

Cahier des charges §§2, 3.3, 6.1 et 6.3 :

- Le profil contient les informations nécessaires à la mise en relation.
- Les réponses sensibles au questionnaire ne sont pas publiques par défaut.
- Les utilisateurs peuvent modifier les informations modifiables.
- Les préférences et critères d'exclusion doivent être respectés par le moteur de matching.
- Les données sont protégées et accessibles selon les droits.

## Livré

- Modèle PostgreSQL `MemberProfile` lié à un compte, avec bio, intérêts, valeurs, habitudes, style de communication et attentes relationnelles.
- Modèle `MatchingPreference` privé, destiné à conserver les critères de matching sans les exposer dans le profil.
- Migration Prisma additive et index unique par utilisateur.
- API authentifiée `GET/PUT /api/v1/profiles/me`.
- API authentifiée `GET/PUT /api/v1/matching/preferences`.
- Validation DTO, limites de taille, normalisation des listes et contrôle d'accès au compte courant.
- Événements d'audit sans enregistrer le contenu privé des préférences.
- Écran PWA « Mon profil » raccordé à l'API et à la base, avec états de chargement, erreur et confirmation.
- Test HTTP couvrant lecture, mise à jour, préférences et accès non authentifié.

## Confidentialité

- Aucun endpoint public ne permet de consulter les réponses ou préférences privées.
- Le profil est lu et modifié uniquement via l'identité authentifiée.
- Les préférences sont stockées séparément du profil.
- Les réponses ne sont pas transmises à un service IA ou tiers.
- Les photos et médias restent en attente du sprint de stockage privé ; aucune URL publique factice n'est créée.

## Limites et suite

- Le moteur de matching n'est pas encore implémenté.
- Le questionnaire adaptatif et ses versions seront livrés séparément. Le cahier des charges définit les domaines de questions mais ne fournit pas une banque de questions définitive ; aucune règle métier supplémentaire n'est inventée.
- Les critères de préférence sont conservés dans un objet JSON versionnable ; leur schéma métier sera défini avec le moteur et la recette de matching.
- Le profil public consultable par un autre membre ne sera exposé qu'après acceptation des règles de visibilité et de consentement mutuel.
- Les médias seront raccordés au stockage objet privé lors du sprint d'intégration correspondant.

## Critères de sortie

- [ ] Migration Prisma validée et appliquée sur PostgreSQL vierge.
- [ ] TypeScript, lint, tests et build backend réussis.
- [ ] Tests HTTP profil/préférences réussis.
- [ ] Frontend formaté, typé, testé et buildé.
- [ ] Vérification visuelle responsive sur les largeurs 320, 390, 768, 1024, 1280 et 1920 px.
