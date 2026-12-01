import { describe, expect, it } from 'vitest';
import tokensCss from '../styles/tokens.css?raw';
import indexHtml from '../../index.html?raw';
import manifestRaw from '../../public/manifest.webmanifest?raw';

const modules = import.meta.glob<string>('/src/**/*.{css,ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
});

/** Fichiers applicatifs : tout `src/` sauf le fichier des tokens et les tests. */
const appFiles = Object.entries(modules).filter(
  ([path]) => path !== '/src/styles/tokens.css' && !/\.(test|spec)\.tsx?$/.test(path),
);
const cssFiles = appFiles.filter(([path]) => path.endsWith('.css'));

const readToken = (name: string): string => {
  const match = new RegExp(`${name}:\\s*([^;]+);`).exec(tokensCss);
  if (!match?.[1]) throw new Error(`Token ${name} introuvable dans tokens.css`);
  return match[1].trim();
};

/** Palette mesurée sur la maquette et validée à l'étape 0. */
const PALETTE: Record<string, string> = {
  '--color-ink': '#14002b',
  '--color-prune': '#481655',
  '--color-coeur': '#821685',
  '--color-violet-nuit': '#3f0268',
  '--color-violet-profond': '#50007a',
  '--color-violet': '#5f0392',
  '--color-violet-vif': '#6d0aa8',
  '--color-violet-clair': '#7817b3',
  '--color-violet-carte': '#8c1cb7',
  '--color-violet-halo': '#9247f6',
  '--color-magenta': '#c71add',
  '--color-lavande': '#e4bdf6',
  '--color-surface': '#f6e4fe',
  '--color-rose': '#fdcae6',
  '--color-succes': '#08c53d',
  '--color-succes-doux': '#cef1d2',
  '--color-succes-bord': '#7dd09a',
  '--color-succes-icone': '#3dad6c',
  '--color-erreur': '#d01160',
  '--color-erreur-doux': '#fdcde5',
  '--color-live': '#fc1d5f',
  '--color-refus': '#f52257',
  '--color-desactive': '#e5d2ee',
};

/**
 * Dette connue : classes Tailwind arbitraires (`rounded-[…]`, `shadow-[…]`) de l'ancienne page
 * d'accueil, à supprimer quand le hero est refait d'après la maquette (S06). Ce compteur ne peut
 * que baisser.
 */
const LEGACY_ARBITRARY_CLASSES: Record<string, number> = {
  '/src/components/home/HomeHero.tsx': 2,
};

describe('design tokens', () => {
  it('inspecte bien les fichiers de src', () => {
    expect(appFiles.length).toBeGreaterThan(5);
    expect(cssFiles.length).toBeGreaterThanOrEqual(1);
  });

  it.each(Object.entries(PALETTE))('%s vaut %s', (name, hex) => {
    expect(readToken(name).toLowerCase()).toBe(hex);
  });

  it('ne définit aucune couleur par défaut de Tailwind', () => {
    expect(tokensCss).toContain('--color-*: initial;');
  });

  it('aucune couleur en dur hors de tokens.css', () => {
    const offenders = appFiles.flatMap(([path, source]) => {
      const found = source.match(
        /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch)\(|\[#/g,
      );
      return found ? [`${path} : ${found.join(', ')}`] : [];
    });
    expect(offenders).toEqual([]);
  });

  it('rayons et ombres des fichiers CSS passent par les tokens', () => {
    const allowed: Record<string, RegExp> = {
      'border-radius': /^(?:var\(|0|50%|inherit|initial)$|^var\(/,
      'box-shadow': /^(?:none|inherit|initial)$|^var\(/,
    };
    const offenders = cssFiles.flatMap(([path, source]) =>
      [...source.matchAll(/(border-radius|box-shadow)\s*:\s*([^;}]+)/g)]
        .filter((match) => !allowed[match[1] ?? '']?.test((match[2] ?? '').trim()))
        .map((match) => `${path} : ${match[0]}`),
    );
    expect(offenders).toEqual([]);
  });

  it('les classes Tailwind arbitraires de rayon et d’ombre ne dépassent pas la dette connue', () => {
    const counts = appFiles.flatMap(([path, source]) => {
      const found = source.match(/(?:rounded|shadow)-\[[^\]]+\]/g);
      return found ? [[path, found.length] as const] : [];
    });
    for (const [path, count] of counts) {
      expect(count, path).toBeLessThanOrEqual(LEGACY_ARBITRARY_CLASSES[path] ?? 0);
    }
  });

  it('plus aucun ancien nom de token', () => {
    const legacy =
      /var\(--(?:bdl-\d+|success(?:-bg)?|danger(?:-bg)?|muted|white|radius-(?:sm|md|lg|pill)|shadow-(?:sm|md|glow)|font)\)/;
    const offenders = appFiles.filter(([, source]) => legacy.test(source)).map(([path]) => path);
    expect(offenders).toEqual([]);
  });

  it('toute variable var(--…) utilisée est définie dans tokens.css', () => {
    const defined = new Set([...tokensCss.matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
    const offenders = appFiles.flatMap(([path, source]) =>
      [...source.matchAll(/var\((--[a-z0-9-]+)/g)]
        .map((match) => match[1] ?? '')
        .filter((name) => !defined.has(name) && !name.startsWith('--tw-'))
        .map((name) => `${path} : ${name}`),
    );
    expect(offenders).toEqual([]);
  });

  it('theme-color et manifest restent alignés sur les tokens', () => {
    const themeColor = /<meta name="theme-color" content="(#[0-9a-fA-F]{6})"/.exec(indexHtml)?.[1];
    const manifest = JSON.parse(manifestRaw) as { theme_color: string; background_color: string };

    expect(themeColor?.toLowerCase()).toBe(readToken('--color-violet'));
    expect(manifest.theme_color.toLowerCase()).toBe(readToken('--color-violet'));
    expect(manifest.background_color.toLowerCase()).toBe(readToken('--color-surface'));
  });
});
