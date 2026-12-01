import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('Page d’accueil BLIND DATE LIVE', () => {
  it('affiche le logo et la navigation principale', () => {
    render(<App />);
    expect(screen.getByAltText('Blind Date Live')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Navigation principale' })).toBeInTheDocument();
  });

  it('affiche le titre et les boutons de la section principale', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { level: 1, name: /trouvez l’amour, vivez l’aventure/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /commencer/i })).toHaveAttribute(
      'href',
      '#inscription',
    );
    expect(screen.getByRole('link', { name: /découvrir/i })).toBeInTheDocument();
  });
});
