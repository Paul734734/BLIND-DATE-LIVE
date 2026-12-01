# Recette visuelle et accessibilité du front (sprint 16)

Date : 1er décembre 2026. Branche : `feat/sprint-16-recette-front`.

## Ce qui a été vérifié automatiquement

- `npm run typecheck`, `npm run lint`, `npm run build` et `npm run test:run` (141 tests) passent.
- Audit **axe-core** sur l'accueil visiteur, la coque connectée avec l'accueil complet, Matching (recherche, erreur, vide),
  Profil, Couple et l'écran de chargement : 0 violation (`src/test/accessibility.test.tsx`).
  Les contrastes ne sont pas calculables dans jsdom, ils sont couverts à part (ci-dessous).
- **Contrastes des tokens** (`src/test/contrast.test.ts`) : 19 couples texte / fond réellement utilisés, tous ≥ 4,5 (AA).
- Aucune couleur, aucun rayon ni aucune ombre en dur hors de `tokens.css` (test existant).

## Ce qui n'a PAS pu être vérifié (aucun navigateur dans l'environnement de travail)

- Captures à 320, 768 et 1280 px et comparaison visuelle avec la maquette : **à faire en local**.
- Lighthouse (PWA, performance, LCP ≤ 2,5 s) : **à faire en local**.
- Installation PWA réelle et mode hors ligne réel : testés uniquement par des tests unitaires et `node --check` sur `sw.js`.

Pour comparer : `VITE_DEMO_DATA=true npm run dev` (port Vite), puis ouvrir `/`, `/#matching`, `/#profil`, `/#couple`,
`/#galerie`, avec les outils de développement en mode responsive (390, 1024, 1440 px).

## Écarts de contraste connus (couleurs mesurées sur la maquette, conservées)

| Élément                                     | Couple                   | Ratio | Remarque                                         |
| ------------------------------------------- | ------------------------ | ----- | ------------------------------------------------ |
| Badge LIVE (texte 10 px)                    | blanc sur `live`         | 3,83  | Sous AA pour du petit texte. `erreur` passerait. |
| Pastille de messages non lus                | blanc sur `refus`        | 4,00  | Idem.                                            |
| Texte secondaire `texte-doux` sur `surface` | `texte-doux` / `surface` | 4,39  | À éviter ; utilisé seulement sur fond blanc.     |

Décision à prendre : garder la couleur exacte de la maquette ou assombrir ces deux badges (`bg-erreur`, ratio 5,34).

## Correspondance maquette → code

| Bloc de la maquette         | Composant                                     | État                                                                  |
| --------------------------- | --------------------------------------------- | --------------------------------------------------------------------- |
| Hero desktop                | `HomeHero`, `HeroVisual`, `NeonHeart`         | Fait. Photo du couple à déposer (`ASSETS.md`), cœur seul en attendant |
| Barre de statistiques       | `StatsBar`                                    | Fait. Masquée sans chiffres réels ; valeurs de la maquette en démo    |
| Hero mobile + onglets       | `HomeHeroMobile`, `TabBar`, `CityHeart`       | Fait. Illustration de ville dessinée en SVG (approximation)           |
| Sidebar, recherche, cloche  | `AppShell`, `Sidebar`, `Topbar`               | Fait. « Premium » remplacé par « VIP » (Q10)                          |
| Bannière Live               | `LiveBanner`                                  | Fait. Photo du présentateur à déposer                                 |
| Ton univers BDL             | `UniverseCards`                               | Fait                                                                  |
| Événements à venir          | `EventCard`, `UpcomingEvents`                 | Fait                                                                  |
| Écran Matching              | `Matching`, `ConcentricHearts`, `RobotMascot` | Fait. Mascotte dessinée en SVG (approximation)                        |
| Profil et détails           | `ProfileDetail`, `Tag`, `BadgeEnLigne`        | Fait. Distance masquée par défaut                                     |
| Écran Couple                | `Couple`, `HeartFrame`, `StatTile`            | Fait. « XP du couple » = somme des XP individuels                     |
| Boutons, toasts, chargement | sprints 2 à 4                                 | Déjà fusionnés                                                        |
| PWA                         | `InstallPrompt`, `sw.js`                      | Invite Chrome / Android faite ; indication iOS non faite              |

## Limites restantes

- Les illustrations SVG (ville, robot, cœurs) et les couleurs de la flamme, du trophée et de la coche « vérifié » sont des
  **approximations** de l'image de la maquette ; les photos finales (couple, présentateur, profils) sont à fournir.
- Les ancres du menu (`#decouvrir`, `#fonctionnement`, `#presentateurs`, `#regles`, `#defis`, `#classements`, `#lives`) et
  les écrans Messages, Défis, Événements, Classement, Abonnement, Paramètres n'existent pas encore : sans maquette, ils
  sont à construire et à faire valider en capture avant fusion (Q9).
- Le mode connecté n'existe qu'en démo (`VITE_DEMO_DATA=true`) tant que l'API et l'authentification (S17, S18) manquent.
