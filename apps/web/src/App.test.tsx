import { fireEvent, render, screen } from '@testing-library/react';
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

    expect(screen.getByRole('heading', { level: 1, name: /votre histoire/i })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /rejoindre l'aventure/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /découvrir le concept/i })).toBeInTheDocument();
  });

  it('ouvre et ferme le menu mobile', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Ouvrir le menu' }));

    expect(screen.getByRole('navigation', { name: 'Navigation mobile' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Fermer le menu' }));

    expect(screen.queryByRole('navigation', { name: 'Navigation mobile' })).not.toBeInTheDocument();
  });
});
