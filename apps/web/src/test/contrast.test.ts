import { describe, expect, it } from 'vitest';
import tokensCss from '../styles/tokens.css?raw';

const token = (nom: string): string => {
  const m = new RegExp(`--color-${nom}:\\s*(#[0-9a-fA-F]{6})`).exec(tokensCss);
  if (!m?.[1]) throw new Error(`Token ${nom} introuvable`);
  return m[1];
};

function luminance(hex: string): number {
  const canaux = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = canaux.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function contraste(a: string, b: string): number {
  const [clair, sombre] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (clair! + 0.05) / (sombre! + 0.05);
}

/** Couples texte / fond réellement utilisés par l'interface : minimum AA (4,5 pour le texte courant). */
const PAIRES_AA: [string, string][] = [
  ['white', 'violet'],
  ['white', 'violet-vif'],
  ['white', 'violet-carte'],
  ['white', 'violet-clair'],
  ['white', 'violet-profond'],
  ['white', 'en-ligne'],
  ['white', 'erreur'],
  ['ink', 'surface'],
  ['ink', 'lavande'],
  ['ink', 'rose'],
  ['ink', 'succes-doux'],
  ['ink-doux', 'white'],
  ['ink-doux', 'surface'],
  ['ink-doux', 'rose'],
  ['texte-doux', 'white'],
  ['violet', 'white'],
  ['violet', 'tag'],
  ['violet', 'surface'],
  ['violet-profond', 'lavande'],
];

describe('contrastes des tokens (WCAG AA)', () => {
  it.each(PAIRES_AA)('%s sur %s ≥ 4,5', (texte, fond) => {
    expect(contraste(token(texte), token(fond))).toBeGreaterThanOrEqual(4.5);
  });

  it('le magenta sur surface reste lisible en grand texte (≥ 3), comme le titre du hero', () => {
    expect(contraste(token('magenta'), token('surface'))).toBeGreaterThanOrEqual(3);
  });
});
