# Audit initial — BLIND DATE LIVE

**Date de l’audit :** 30 novembre 2026 — **Portée :** dépôt local, ressources visuelles, application web versionnée et fichiers locaux non suivis. — **Mode :** audit et livrables documentaires uniquement. Aucun code produit ni fichier préexistant modifié.

## 1. Synthèse

Le dépôt est un monorepo en amorçage. Il contient une application React/TypeScript/Vite, les références graphiques, une première page publique, un socle PWA, des tests de rendu simples et une infrastructure locale PostgreSQL/Redis. Il ne contient pas encore d’API, de schéma SQL, de migrations, de logique métier serveur, ni de flux de compte, paiement, matching, couple, compétition ou administration.

Le périmètre réellement livré est donc une **base frontend de landing page**, et non une plateforme utilisable. Les contrôles locaux exécutés sur l’état présent passent : 3 tests, ESLint, TypeScript et build Vite. Ils ne couvrent que cette base web.

Le cahier des charges Markdown du dépôt compte 1 062 lignes et contient les décisions métier, formules, exigences de sécurité et critères de recette. Le fichier DOCX mentionné dans la demande n’a pas été trouvé dans le dépôt ni dans son parent immédiat ; l’équivalence exacte avec ce Markdown reste à confirmer à réception du DOCX.

## 2. État Git et périmètre observé

- Branche courante : `sprint/2-landing-web`.
- `HEAD`, `main` et `origin/main` locaux pointent sur `ca346f1` (`merge: sprint 1`).
- Branche distante visible localement : `origin/sprint/1-design-system` (`e304661`). Aucun tag n’est présent.
- Remote configuré : `origin` vers le dépôt GitHub indiqué par le projet.
- Arbre suivi propre au début de l’audit, hormis six composants/CSS non suivis dans `apps/web/src/components/` : `Hero.tsx`, `Navbar.tsx`, `StatsBar.tsx` et leurs feuilles CSS. Ils n’ont pas été ajoutés ni modifiés.
- La tentative de lecture des refs GitHub a échoué par erreur DNS (`Could not resolve host: github.com`). L’état distant actuel ne peut donc pas être certifié.
- `.env` existe localement mais est ignoré par Git. Son contenu n’a pas été lu ni exposé.

## 3. Références produit et identité visuelle

### Cahier des charges

`docs/CAHIER_DES_CHARGES.md` est la référence fonctionnelle disponible. Elle fixe notamment le marché camerounais, le public adulte de 18 à 30 ans, le lancement en PWA, les offres de 2 500 / 5 000 / 10 000 FCFA, le consentement mutuel, les règles de matching, les cycles d’abonnement, les paiements idempotents, la messagerie privée, les règles XP/PCH/PCS, les divisions, les lives, les votes, la finale, les cadeaux, les commissions et les critères de sécurité/recette.

Le DOCX V3 cité séparément n’est pas présent dans le dépôt. Avant de coder une règle métier, il faudra comparer ce DOCX à la version Markdown pour écarter une divergence de version.

### Maquette et logo

- `design/template-ui.png` (planche 1536×1024) montre une landing desktop dans une fenêtre navigateur, un accueil mobile, un dashboard tablette/desktop, puis les écrans de matching, profil, couple, boutons/états, chargement et transitions.
- La hiérarchie est identifiable : navigation violette, hero à deux colonnes avec titre et couple à droite, appels à l’action, preuve sociale et bandeau de statistiques ; sur mobile, logo centré, accroche, bouton principal, visuel en bas et barre de navigation ; le dashboard présente une sidebar, un live vedette, des raccourcis, événements et classement.
- La direction visuelle est lumineuse, romantique et premium : prune/violet, magenta/rose, lavande et blanc ; cartes arrondies, ombres douces, cœurs et illustrations. `docs/DESIGN.md` fournit une palette de référence cohérente.
- `design/logo-bdl.png` est le logo source ; les PNG dérivés existent sous `apps/web/src/assets/`. Le composant `Logo` utilise ces vrais fichiers.
- Le visuel d’accueil suivi (`hero-couple-preview.jpg`) est une image générique de couple, pas une reproduction complète du visuel principal de la maquette. Les visuels demandés dans le CDC doivent conserver leurs crédits/licences.

## 4. Architecture et configuration existantes

### Frontend

- Monorepo npm workspaces, avec seul workspace applicatif `apps/web`.
- React 19, TypeScript strict, Vite 8, Tailwind CSS 4, police Plus Jakarta Sans auto-hébergée.
- L’application montée (`App.tsx`) rend `HomeHeader` et `HomeHero`. Aucun routeur, client API, gestion de session ou navigation applicative n’est présent.
- Les tokens Tailwind sont définis dans `src/index.css`. Une seconde feuille `src/styles/tokens.css` et une feuille globale `src/styles/global.css` existent mais ne sont pas importées par l’entrée actuelle ; elles définissent une palette différente. Il faut choisir une source canonique avant d’étendre le système de design.
- Le composant `Button` existe avec variantes et état de chargement, mais n’a pas encore de couverture de test propre.
- Les liens d’inscription/connexion et sections de navigation pointent vers des ancres sans formulaire ni section correspondante dans l’application actuelle.
- Les six composants non suivis constituent un prototype concurrent : ils référencent `/logo.png` et `/hero-couple.png` (ressources absentes sous ces chemins), ont des liens `#` sans destination et affichent des chiffres non sourcés (`+250K`, `98 %`, `+10K`). Ils ne sont pas montés dans `App` et ne doivent pas être considérés comme livrés.

### PWA

- Manifeste, icônes, page hors ligne et service worker sont présents.
- Le service worker met en cache les ressources statiques same-origin et propose un fallback de navigation hors ligne. Il n’existe pas encore de stratégie de cache documentée/testée par type de donnée, ni de synchronisation métier ; aucun paiement ou score ne doit être repris/validé localement.
- Pas de tests PWA, de mesure LCP, de test multi-navigateur ou de contrôle visuel responsive automatisé recensé.

### Backend, données et infrastructure

- `docker-compose.yml` fournit uniquement PostgreSQL 16 et Redis 7 pour le développement local, avec ports liés à localhost et health checks.
- Aucun `apps/api`, package partagé, Dockerfile, migration, schéma, seed, configuration ORM, API REST, websocket, stockage objet, logs structurés, monitoring ou pipeline de déploiement n’est présent.
- La CI GitHub actuelle exécute format, lint, typecheck, tests, build et validation Compose ; elle ne vérifie aucun backend ni migration. Le workflow est déclenché sur `main` et les pull requests.
- `.env.example` ne décrit que les identifiants/ports PostgreSQL et Redis.

## 5. Tests et résultats observés

Commandes exécutées à l’état audité :

| Contrôle                                         | Résultat                                                                                                            |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `npm test`                                       | Réussi : 1 fichier, 3 tests. Couverture de présence du logo/navigation/titre et ouverture/fermeture du menu mobile. |
| `npm run lint`                                   | Réussi.                                                                                                             |
| `npm run typecheck`                              | Réussi.                                                                                                             |
| `npm run build`                                  | Réussi : build Vite de production.                                                                                  |
| Lecture des branches distantes (`git ls-remote`) | Non concluante : résolution DNS GitHub impossible depuis cet environnement.                                         |

Ces résultats attestent uniquement que le frontend existant compile et que ses trois tests de rendu passent. Ils ne prouvent ni le fonctionnement d’une API, ni la conformité fonctionnelle ou sécuritaire du produit.

## 6. Écarts prioritaires par rapport au produit visé

1. **Périmètre fonctionnel :** seule une première vue de landing est reliée ; les autres écrans de la planche et tous les modules métier sont absents.
2. **Backend :** NestJS, API versionnée, validation, permissions, sessions et tâches asynchrones restent à construire.
3. **Données :** aucune modélisation PostgreSQL, migration, contrainte, index, transaction ou stratégie de conservation/audit.
4. **Auth/sécurité :** aucun OTP, contrôle d’âge, session, rôle, rate limiting, consentement, signalement ou blocage.
5. **Paiements/finance :** aucun adaptateur, commande, webhook, idempotence, registre append-only, remboursement ou rapprochement.
6. **Matching/couple/messagerie :** aucune règle exécutable, aucune confidentialité de propositions, aucun chat/websocket.
7. **Compétition :** aucun ledger XP/PCH/PCS, défi versionné, classement, division, qualification, sélection de live ou test REC-01..12.
8. **Administration :** aucune interface ni contrôle d’accès séparé par rôle.
9. **Design :** écart de composition significatif avec le template : l’image du couple est intégrée dans une carte hero autonome, tandis que la maquette montre un visuel intégré au décor et un bandeau statistique superposé ; dashboard et écrans secondaires absents. L’accueil ne doit pas annoncer de métriques inventées.
10. **Exploitation :** pas de déploiement, environnements, sauvegarde/restauration, monitoring, politique de médias ou documentation opérationnelle.

## 7. Risques et décisions de cadrage

- **Version de référence incertaine :** récupérer le DOCX et comparer ses 25 pages/annexes au Markdown, qui porte déjà une version consolidée 3.0 alors que le nom demandé est V3.
- **Travail local non suivi :** six fichiers landing ne sont pas dans Git ; ils restent préservés et doivent être examinés avant toute intégration/suppression.
- **Remote non vérifié :** l’audit réseau n’a pas pu vérifier les branches ou droits GitHub. Aucun commit/push distant n’est attesté par cet audit.
- **Règles financières et légales :** le CDC demande des vérifications de contrats/frais CamPay et Maviance ainsi qu’une revue juridique locale avant lancement ; ces éléments ne sont pas configurés.
- **Sécurité et données sensibles :** profil, âge, identité, conversation, santé/sécurité et historique financier exigent minimisation, contrôles d’accès et politiques de conservation définies avant exposition.
- **Taille du mandat :** paiements, scoring, votes, cadeaux et fonds sont des systèmes transactionnels distincts ; les développer directement dans des composants frontend créerait des risques d’intégrité et d’abus.
- **Médias et droits :** les photos/vidéos et diffusions nécessitent consentement documenté, stockage objet, limites et procédures de retrait/modération.
- **Disponibilité/dépendances :** la promesse live dépend de plateformes tierces ; l’application ne doit pas annoncer une intégration API non confirmée.

## 8. Recommandation de séquencement

Suivre les phases du CDC sans annoncer les intégrations externes comme actives avant accès fournisseur : cadrage/version des références, fondations et landing fidèle, comptes/profils, paiements, matching/couple, messagerie, compétition, lives/votes/cadeaux, finale, puis recette de lancement et préparation native. Le plan détaillé est dans [`ROADMAP.md`](ROADMAP.md) et les livrables actuels sont consignés dans [`IMPLEMENTATION_STATUS.md`](IMPLEMENTATION_STATUS.md).
