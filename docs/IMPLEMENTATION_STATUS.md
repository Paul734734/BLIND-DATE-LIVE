# État de réalisation

Dernière revue distante : 1er décembre 2026, après intégration du sprint 16 sur `main`.
Référence auditée : commit `3ded0afb587c463bfb7fd104c2bff9149202af2b`.
Ce document distingue les éléments présents dans le dépôt des fonctions réellement opérationnelles en production.

## Synthèse

Les sprints 01 à 16 du socle frontend sont intégrés dans `main`. La PWA possède une identité visuelle, une landing initiale, des composants de design system, des écrans de démonstration et des bases de navigation responsive. Le dernier workflow GitHub Actions de `main` est réussi.

**Le produit n'est pas encore exploitable comme plateforme de rencontres.** Aucun backend métier, authentification réelle, base de données applicative, paiement, matching, messagerie connectée, compétition ou back-office n'est livré.

| Phase | Statut | Présent dans le dépôt | Travail restant / preuve de sortie |
| --- | --- | --- | --- |
| 0 — Audit et cadrage | Partiel | CDC Markdown, DCT transmis, maquette, architecture, roadmap et audit initial. Dépôt distant désormais vérifié. | Comparer toute version DOCX de référence si elle est fournie ; consigner les décisions produit encore ouvertes et les dépendances externes. |
| 1 — Socle et identité | Partiel avancé | Monorepo npm, PWA React/TypeScript, logo, tokens, composants, landing, écrans Matching/Profil/Couple de démonstration, responsive de base, Compose PostgreSQL/Redis, CI frontend. | Finaliser les sections publiques et les routes absentes sans inventer leur design ; valider visuellement aux largeurs 320–1920 px ; ajouter API NestJS, migrations, authentification OTP, profils, rôles et back-office initial. |
| 2 — Paiements | Non commencé | Tarifs et règles documentés. | Commandes, adaptateurs CamPay/Maviance, webhooks authentifiés, idempotence, registre append-only, remboursements, rapprochement et tests sandbox officiels. |
| 3 — Matching | Non commencé | Règles et modèle de compatibilité documentés. | Questionnaire privé, moteur déterministe versionné, filtres mutuels, propositions, cooldowns et formation atomique du couple. |
| 4 — Espace couple | Maquettes / démo seulement | Premiers composants et écran Couple avec données de démonstration. | Persistance réelle, invitations/dissolution, chat temps réel, médias privés, blocage, signalement, notifications et contrôles d'accès. |
| 5 — Compétitions | Non commencé | Formules XP/PCH/PCS et règles décrites dans le CDC/DCT. | Défis versionnés, auto-évaluation serveur, ledger immuable, classements, snapshots, divisions, départages et qualifications testés. |
| 6 — Lives, votes et cadeaux | Non commencé | Règles documentées. | Sélection des six couples, confirmation admin, votes anti-doublon/anti-fraude, clôture, cadeaux et ventilation financière. |
| 7 — Finale | Non commencé | Règles de finale documentées. | Outils jury, normalisation 60/40, gestion des dix finalistes, budgets, consentements, audit et répétition opérationnelle. |
| 8 — Audit final et lancement | Non commencé | CI frontend uniquement. | Tests E2E, sécurité, charge, monitoring, sauvegardes/restauration, staging/production et recette complète. |
| 9 — Applications natives | Hors V1 | PWA prévue comme client initial. | À engager après financement ; réutiliser la même API et les mêmes règles serveur. |

## Preuves vérifiées sur GitHub

- `main` pointe sur `3ded0afb587c463bfb7fd104c2bff9149202af2b`, issu de la fusion du sprint 16.
- Le workflow CI du commit `3ded0afb` est terminé avec la conclusion `success`.
- La recette du sprint 16 consigne 141 tests réussis, `typecheck`, `lint` et `build` réussis, ainsi que 0 violation axe-core sur les écrans testés.
- La recette visuelle précise que les captures comparatives aux largeurs 320, 768 et 1280 px, Lighthouse, l'installation réelle et le mode hors ligne réel restent à vérifier manuellement.
- Le dépôt contient PostgreSQL 16 et Redis 7 dans Docker Compose, mais aucune application `apps/api`, aucun schéma/migration métier et aucun client admin.
- Les écrans connectés visibles dans le frontend utilisent encore des données de démonstration ; ils ne constituent pas des parcours utilisateurs reliés à un serveur.
- Un pull request distinct (`#2`, branche `feat/ma-branche`) reste ouvert. Il n'a pas été fusionné ni modifié dans cette revue.

## Écarts frontend encore connus

- Les sections publiques et ancres de navigation listées dans `docs/RECETTE_VISUELLE.md` ne sont pas toutes implémentées.
- Les écrans Messages, Défis, Événements, Classement, Abonnement et Paramètres restent à construire et à faire valider sur la base de maquettes approuvées.
- Les visuels de couple, présentateur et profils finaux restent à fournir ; certaines illustrations actuelles sont des approximations SVG.
- L'aide d'installation iOS (« Partager → Sur l'écran d'accueil ») reste à faire.
- La validation responsive et Lighthouse en navigateur réel n'est pas attestée par la CI actuelle.

## Règles de livraison

1. Une branche par sprint, créée depuis le dernier `main` validé.
2. Un périmètre borné avec critères d'acceptation et tests avant développement.
3. Exécuter les contrôles disponibles ; une CI verte ne remplace pas les tests manuels requis.
4. Mettre à jour ce document et la roadmap avec les preuves réellement obtenues.
5. Pousser le sprint sur sa branche, ouvrir une PR et attendre les contrôles avant intégration.
6. Ne jamais déclarer un fournisseur, une fonction financière ou un parcours de production actif sans intégration et vérification réelles.

## Prochain chantier recommandé

**Sprint 17 — fondations backend et contrat d'API.** Avant les paiements ou le matching, créer l'application NestJS, les conventions de configuration/validation/erreurs, le health check, le socle Prisma/PostgreSQL et les migrations initiales, avec tests d'intégration. Garder les adaptateurs SMS et paiement en mode mock uniquement dans les environnements de test. Ne pas commencer le sprint 18 avant la réussite des critères du sprint 17.
