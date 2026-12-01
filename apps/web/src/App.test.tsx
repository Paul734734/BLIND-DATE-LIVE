import { afterEach, describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { App } from './App';
import { renderWithAuth } from './test/renderWithAuth';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Page d’accueil BLIND DATE LIVE', () => {
  it('affiche le logo et la navigation principale', () => {
    renderWithAuth(<App />);
    expect(screen.getAllByAltText('Blind Date Live').length).toBeGreaterThan(0);
    expect(screen.getByRole('navigation', { name: 'Navigation principale' })).toBeInTheDocument();
  });

  it('affiche le titre et les boutons de la section principale', () => {
    renderWithAuth(<App />);
    expect(
      screen.getAllByRole('heading', { level: 1, name: /trouvez l’amour, vivez l’aventure/i }),
    ).toHaveLength(2);
    for (const lien of screen.getAllByRole('link', { name: /^commencer/i })) {
      expect(lien).toHaveAttribute('href', '#inscription');
    }
    expect(screen.getAllByRole('link', { name: /^découvrir/i }).length).toBeGreaterThan(0);
  });
});
