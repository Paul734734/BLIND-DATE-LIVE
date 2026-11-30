# Feuille de route du dépôt

Chaque étape = un lot de travail terminé, vérifié, commité et poussé avant de passer à la suivante.
Elle suit les phases 0 à 9 du cahier des charges (§23).

| Étape | Contenu                                                                           | Phase CDC |
| ----- | --------------------------------------------------------------------------------- | --------- |
| 1     | Fondations du dépôt : monorepo, conventions, docs, infra locale, CI               | 0         |
| 2     | Frontend : Vite + React + TS + Tailwind, design tokens du template, logo, polices | 1         |
| 3     | PWA : manifest, icônes, service worker, offline, écrans de chargement / splash    | 1         |
| 4     | Page d'accueil publique responsive (mobile 320 px → desktop), fidèle au template  | 1         |
| 5     | Navigation (mobile / tablette / desktop), composants : boutons, états, toasts     | 1         |
| 6     | API NestJS : socle, validation, santé, PostgreSQL + Redis, Dockerfile             | 1         |
| 7     | Auth : téléphone + OTP, sessions, rôles, protection anti-abus                     | 1         |
| 8     | Profil, questionnaire, vérification d'âge                                         | 1         |
| 9     | Offres, commandes, paiements CamPay / Maviance, registre financier idempotent     | 2         |
| 10    | Matching et formation de couple (acceptation mutuelle)                            | 3         |
| 11    | Espace couple : messagerie temps réel, médias, signalement, blocage               | 4         |
| 12    | Défis, XP / PCH / PCS, classements, divisions, qualification                      | 5         |
| 13    | Lives, votes anti-fraude, cadeaux virtuels, influenceurs                          | 6         |
| 14    | Back-office (modération, finance, compétitions)                                   | 1–7       |
| 15    | Durcissement, tests de charge, recette, déploiement                               | 8         |

Les étapes 10 à 15 seront redécoupées plus finement au moment de les attaquer.
