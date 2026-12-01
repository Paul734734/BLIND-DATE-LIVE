# Identité visuelle — Blind Date Live

Références : `design/template-ui.png` (planche UI) et `design/logo-bdl.png` (logo).

**Source de vérité des valeurs : [`apps/web/src/styles/tokens.css`](../apps/web/src/styles/tokens.css).**
Ce fichier ne duplique pas les valeurs au-delà du tableau ci-dessous ; un test
(`apps/web/src/test/tokens.test.ts`) vérifie que la palette n'a pas dérivé, qu'aucune couleur, aucun
rayon et aucune ombre ne sont écrits en dur ailleurs, et que `theme-color` et le manifest restent
alignés.

Les valeurs sont mesurées sur la maquette (1536×1024, ±3 à 5 niveaux par canal à cause des
dégradés). Les tailles de texte et de composants sont des estimations (planche réduite à ≈ 0,53),
à confirmer dans le sprint de l'écran concerné.

## Palette

| Token                    | Valeur    | Usage                                  |
| ------------------------ | --------- | -------------------------------------- |
| `--color-ink`            | `#14002b` | Titres et texte courant                |
| `--color-prune`          | `#481655` | Logo                                   |
| `--color-coeur`          | `#821685` | Cœur du logo                           |
| `--color-violet-nuit`    | `#3f0268` | Début du dégradé du bandeau Live       |
| `--color-violet-profond` | `#50007a` | Navigation active, écran de chargement |
| `--color-violet`         | `#5f0392` | Boutons principaux                     |
| `--color-violet-vif`     | `#6d0aa8` | Survol, bouton en chargement           |
| `--color-violet-clair`   | `#7817b3` | Reflet des boutons principaux          |
| `--color-violet-carte`   | `#8c1cb7` | Carte Premium / VIP                    |
| `--color-violet-halo`    | `#9247f6` | Fin du dégradé du bandeau Live         |
| `--color-magenta`        | `#c71add` | Accent des titres, focus clavier       |
| `--color-lavande`        | `#e4bdf6` | Fond de page                           |
| `--color-surface`        | `#f6e4fe` | Hero, cartes                           |
| `--color-rose`           | `#fdcae6` | Carte événement                        |
| `--color-succes`         | `#08c53d` | Icône de succès (fond `succes-doux`)   |
| `--color-erreur`         | `#d01160` | Icône d'erreur (fond `erreur-doux`)    |
| `--color-live`           | `#fc1d5f` | Badge LIVE                             |
| `--color-refus`          | `#f52257` | Bouton refuser                         |
| `--color-desactive`      | `#e5d2ee` | Fond des éléments désactivés           |

Les autres tokens (surfaces secondaires, textes secondaires, dégradés, rayons, ombres, mouvement,
tailles tactiles, focus) sont dans `tokens.css`.

## Principes

- Mobile-first, dès 320 px ; zones tactiles ≥ 44 px (`--taille-tactile`).
- Boutons, pills et tags en pilule complète ; cartes à `--radius-carte` ; ombres douces teintées
  violet ; dégradés lavande ; cœurs décoratifs.
- Police : Plus Jakarta Sans (auto-hébergée via `@fontsource-variable`), graisses 500 à 800.
- Logo : fichier officiel `design/logo-bdl.png`, jamais redessiné.
- Texte blanc sur `--color-violet` : contraste AA. Les icônes `succes` et `erreur` ne portent pas de
  texte : le texte des états reste en `--color-ink`.
- Contrastes mesurés sur les valeurs de la maquette (WCAG 2.1) : AA partout pour les paires
  principales (blanc sur `violet` 10,97 ; `ink` sur `surface` 16,39). Trois écarts assumés, repris
  de la maquette et à arbitrer : `texte-doux` sur `surface` (4,39, juste sous 4,5 pour du petit
  texte), `magenta` sur `surface` (3,78, réservé aux titres de grande taille) et blanc sur `live`
  (3,83, texte du badge LIVE). Le texte des éléments désactivés est exempté.
- Mouvement réduit respecté (`prefers-reduced-motion`).
