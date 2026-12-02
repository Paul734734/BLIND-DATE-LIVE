# État de réalisation

Dernière revue : 1er décembre 2026.

## Synthèse

- Sprints 01 à 16 : socle frontend et design system intégrés dans `main`.
- Sprint 17 : API NestJS/Prisma/PostgreSQL, migration initiale et CI backend intégrés.
- Sprint 18 : OTP, contrôle 18+, consentements, sessions sécurisées, rotation/révocation et RBAC intégrés.
- Sprint 19 : inscription/connexion PWA connectées à l'API, routes membres protégées et espace membre réel.
- Sprint 20 : profil membre modifiable, préférences privées et API sécurisée.
- Sprint 21 : questionnaire adaptatif versionné, réponses privées, administration API et écran Matching.
- Sprint 22 : scoring déterministe versionné, seuil 90 %, exclusions, propositions réciproques et formation atomique du couple.
- Sprint 23 : espace couple, messagerie texte persistante, blocage/signalement, dissolution et notifications internes.
- Sprint 24 : moteur de compétition en cours ; saisons et défis versionnés, réponses privées des deux partenaires, validation serveur, registre XP/PCH, classements, divisions et écran membre initial.

**BLIND DATE LIVE n'est pas prêt pour une ouverture publique.** Aucun fournisseur SMS ni paiement n'est connecté. La banque officielle de questions doit encore être publiée par la Direction. Les pondérations de scoring doivent être configurées et publiées avant le premier cycle. Les pièces jointes photo/vocales, WebSocket, notifications push, compétitions, lives, cadeaux, finale et administration visuelle restent à développer.

## Phase 0 — Audit et cadrage : partiel

Présent : cahier des charges Markdown, DCT transmis, maquette, architecture, roadmap et audit initial.

Restant : comparer toute version DOCX de référence si elle est fournie ; finaliser les décisions produit et juridiques encore ouvertes.

## Phase 1 — Socle, PWA et identité : en cours

### Présent

- Monorepo npm, PWA React/TypeScript/Vite, identité visuelle, tokens, composants, landing initiale et navigation responsive.
- PostgreSQL, Redis, Docker Compose, API NestJS versionnée sous `/api/v1`, Prisma et migrations.
- Configuration stricte, Helmet, CORS, ValidationPipe et rate limiting.
- OTP E.164 avec hash HMAC, expiration, tentatives, cooldown, quota et adaptateur local de développement.
- Ticket d'inscription à usage unique, contrôle 18+, consentements et états de compte.
- Sessions persistées, JWT d'accès court, refresh token opaque rotatif dans cookie HttpOnly, détection de rejeu et révocation.
- Guards JWT/RBAC initiaux, liste/révocation de sessions et contrôle d'origine du refresh.
- Client API frontend, récupération de session et access token conservé en mémoire.
- Écrans PWA inscription, connexion, OTP, onboarding et espace membre avec données réelles.
- Édition du profil et préférences de matching privées.
- Questionnaire versionné : brouillons, publication, archivage, types de questions, conditions adaptatives, sauvegarde et verrouillage.
- API d'administration questionnaire réservée à Direction et Super Admin.
- Scoring déterministe versionné : choix/booléen exact, Jaccard pour choix multiples, proximité linéaire pour échelles ; texte libre non scoré automatiquement.
- Seuil cible 90 %, exclusions explicites, sélection sans doublon, réservations uniques, décisions réciproques et couple créé transactionnellement.
- Conversations privées persistantes, messages texte, historique, accusés de lecture et contrôle du couple actif.
- Blocage/déblocage, signalements, file de modération et dissolution du couple.
- Notifications internes pour matching, formation du couple, messages et dissolution.
- Journal d'audit sans contenu privé des réponses ni contenu des messages.

### Preuves CI

- Sprint 17 / PR #10 : migration PostgreSQL, tests, typecheck et build réussis.
- Sprint 18 / PR #11 : tests backend, migration, typecheck et build réussis.
- Sprint 19 / PR #13 : CI frontend/backend réussie.
- Sprint 20 / PR #14 : CI frontend/backend réussie.
- Sprint 21 / PR #15 : Prisma generate/validate, migrations, typecheck, tests HTTP et build réussis.
- Sprint 22 / PR #16 : migrations, typecheck, tests unitaires et HTTP, build backend, lint, tests et build frontend réussis.
- Sprint 23 / PR #17 : migration, typecheck, tests HTTP couple/sécurité, build backend, lint, tests et build frontend réussis.

### Restant

- Intégrer le fournisseur SMS réel et ses identifiants sandbox.
- Finaliser les textes juridiques des CGU et de la politique de confidentialité.
- Faire rédiger et publier la banque officielle de questions par la Direction.
- Configurer et publier les pondérations officielles du scoring.
- Ajouter le stockage privé des photos et médias.
- Remplacer le polling chat de 5 secondes par WebSocket si nécessaire après recette.
- Activer les notifications push après configuration VAPID/fournisseur.
- Compléter les sections publiques et tous les écrans membres selon les maquettes.
- Construire l'interface visuelle du back-office ; les administrations questionnaire, scoring et modération sont actuellement disponibles par API.
- Ajouter les permissions fines, vérification d'identité renforcée, support et recours.
- Tester le build d'image API, les parcours navigateur, l'installation PWA, l'offline réel et Lighthouse sur appareils modestes.
- Vérifier visuellement les largeurs 320, 390, 768, 1024, 1280 et 1920 px.

## Phase 2 — Paiements : non commencé

Les offres et règles sont documentées. Restent commandes, adaptateurs CamPay/Maviance, webhooks authentifiés, idempotence, registre append-only, remboursements, rapprochement et tests sandbox officiels.

## Phase 3 — Matching : moteur V1 livré, recette métier restante

Présent : préférences privées, questionnaire adaptatif versionné, scoring déterministe 0–100, seuil 90 %, exclusions, propositions sans doublon, acceptation/refus réciproques et création atomique du couple.

Restant : publication de la banque officielle de questions, configuration des pondérations par la Direction, recette métier du scoring sur des cas représentatifs et cycle d'exploitation.

## Phase 4 — Espace couple : socle livré

Présent : couple actif, conversation privée, messages texte, accusés de lecture, blocage, signalement, revue de signalements, dissolution et notifications internes.

Restant : photos et vocaux via stockage privé, WebSocket, notifications push et recette opérationnelle complète.

## Sprint 24 — Compétitions et progression : en cours

### Présent sur la branche `sprint/24-competition-engine`

- Modèles Prisma et migrations PostgreSQL pour saisons, défis versionnés, participations, réponses privées et registre append-only.
- Publication des saisons et défis ; le barème est verrouillé après publication.
- Inscription d'un couple actif ; chaque partenaire transmet sa réponse privée une seule fois.
- Évaluation administrative ; pour un défi individuel, le score du couple est la moyenne des deux notes et les seuils publiés déterminent réussite et victoire.
- Barèmes XP/PCH du cahier, coefficient ×2 pour un défi principal et bonus du tournoi hebdomadaire.
- Registre à clés d'événement uniques et annulations par écritures inverses auditées.
- Classements hebdomadaire et saisonnier avec départages ; PCS est calculé comme la somme des PCH de la saison.
- Divisions Bronze, Argent et Or ; cycle de deux semaines, minimum de trois défis validés, promotions et relégations selon les pourcentages du cahier.
- Première interface membre connectée aux API pour défis, réponses, progression et classement hebdomadaire.
- Console d'administration initiale : saisons, publication/activation/clôture, création/publication/fermeture de défis, consultation des réponses privées, validation des résultats, attribution du bonus hebdomadaire et application des cycles de division.

### Restant avant clôture du sprint

- CI complète verte sur le commit `e4047e5` : format, lint, typecheck, tests et build frontend ; génération/validation Prisma, migrations, typecheck, tests et build backend. Toute modification ultérieure doit repasser la CI.
- Ajouter des tests HTTP d'intégration couvrant inscription, double réponse, évaluation, anti-doublon, annulation et mouvements de division.
- Ajouter l'annulation des résultats et la consultation visuelle de l'historique d'audit dans le back-office.
- Finaliser les recettes de départage, les cas de frontière de semaine Africa/Douala et les égalités de division.
- Intégrer les critères d'éligibilité au live après disponibilité du module d'abonnement ; aucun couple ne doit être annoncé éligible sans vérification de ses deux abonnements.
- Vérifier les écrans sur les largeurs 320, 390, 768, 1024, 1280 et 1920 px.

## Phase 5 — Compétitions : en cours (Sprint 24)

Présent : défis versionnés, réponses privées des partenaires, validation serveur, registre XP/PCH, PCS dérivé, classements hebdomadaire/saison, départages, divisions et mouvements idempotents.

Restant : recette complète des barèmes, administration visuelle du tournoi et des cycles, snapshots/archives, sélection live éligible, qualifications de finale et tests anti-fraude/charge.

## Phase 6 — Lives, votes et cadeaux : non commencé

Restent sélection des couples, votes anti-doublon et anti-fraude, clôture, cadeaux et ventilation financière.

## Phase 7 — Finale : non commencé

Restent outils jury, normalisation 60/40, gestion des dix finalistes, budgets, consentements, audit et répétition opérationnelle.

## Phase 8 — Audit final et lancement : non commencé

Restent tests E2E complets, sécurité, charge, monitoring, sauvegardes/restauration, staging/production et recette complète.

## Phase 9 — Applications natives : hors V1

La PWA est le client initial. Les applications Android/iOS seront engagées après financement et réutiliseront la même API et les mêmes règles métier.

## Accès externes à préparer

Voir `docs/ACCESS_REQUIREMENTS.md`. Aucun secret ne doit être transmis dans une conversation ni commité. Le fournisseur SMS sera le premier choix externe ; CamPay/Maviance seront requis avant le sprint paiements.

## Règles de livraison

1. Une branche par sprint, créée depuis le dernier `main` validé.
2. Un périmètre borné avec critères d'acceptation et tests avant développement.
3. Exécuter les contrôles disponibles ; une CI verte ne remplace pas les tests manuels requis.
4. Mettre à jour ce document et la roadmap avec les preuves réellement obtenues.
5. Pousser le sprint sur sa branche, ouvrir une PR et attendre les contrôles avant intégration.
6. Ne jamais déclarer un fournisseur, une fonction financière ou un parcours de production actif sans intégration et vérification réelles.

## Prochain chantier recommandé

**Finaliser le Sprint 24 — Compétitions et progression**, puis ouvrir le Sprint 25 — Paiements et registre financier, avec les adaptateurs CamPay/Maviance et les webhooks authentifiés.
