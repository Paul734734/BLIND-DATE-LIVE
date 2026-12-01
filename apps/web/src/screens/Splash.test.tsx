import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Splash } from './Splash';

describe('Splash', () => {
  it('affiche le logo, le titre et le sous-texte', () => {
    render(<Splash />);
    expect(
      screen.getByRole('status', { name: 'Chargement de Blind Date Live' }),
    ).toBeInTheDocument();
    expect(screen.getByAltText('Blind Date Live')).toBeInTheDocument();
    expect(screen.getByText('Préparez-vous…')).toBeInTheDocument();
    expect(screen.getByText(/Une belle surprise vous attend/)).toBeInTheDocument();
  });

  it('accepte des textes personnalisés', () => {
    render(<Splash title="Un instant" subtitle="Presque prêt" />);
    expect(screen.getByText('Un instant')).toBeInTheDocument();
    expect(screen.getByText(/Presque prêt/)).toBeInTheDocument();
  });

  it('désactive l’animation si le mouvement est réduit', () => {
    const { container } = render(<Splash />);
    const coeurs = container.querySelector('svg');
    expect(coeurs?.getAttribute('class')).toContain('motion-reduce:animate-none');
  });
});
