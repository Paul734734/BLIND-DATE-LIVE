import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MODE_DEMO } from '../../lib/demoData';
import { HomeHero } from './HomeHero';

describe('HomeHero', () => {
  it('reprend les textes de la maquette', () => {
    render(<HomeHero />);
    expect(screen.getByText('Blind Date Live')).toBeInTheDocument();
    expect(screen.getByText(/rencontrez, jouez, compétez/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Commencer' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Découvrir' })).toBeInTheDocument();
  });

  it('met « l’aventure ! » en accent magenta', () => {
    render(<HomeHero />);
    const accent = screen.getByText(/l’aventure/);
    expect(accent.className).toContain('text-magenta');
  });

  it('masque le bloc utilisateurs actifs tant que l’API ne fournit aucun chiffre', () => {
    render(<HomeHero />);
    expect(screen.queryByText(/utilisateurs actifs/i)).not.toBeInTheDocument();
  });

  it('affiche le bloc utilisateurs actifs quand des chiffres réels sont fournis', () => {
    render(
      <HomeHero
        communaute={{ total: '1 204', avatars: [{ nom: 'Awa Mbarga' }, { nom: 'Kevin Ndong' }] }}
      />,
    );
    expect(screen.getByText('1 204')).toBeInTheDocument();
    expect(screen.getByText(/utilisateurs actifs/i)).toBeInTheDocument();
    expect(screen.getAllByRole('img', { name: /awa mbarga|kevin ndong/i })).toHaveLength(2);
  });

  it('le mode démo est désactivé par défaut', () => {
    expect(MODE_DEMO).toBe(false);
  });

  it('affiche le cœur néon et un espace réservé neutre si la photo est absente', () => {
    render(<HomeHero />);
    expect(screen.getByTestId('coeur-neon')).toBeInTheDocument();
    fireEvent.error(screen.getByRole('img', { name: /couple complice/i }));
    expect(screen.getByTestId('visuel-espace-reserve')).toBeInTheDocument();
    expect(screen.queryByRole('img', { name: /couple complice/i })).not.toBeInTheDocument();
  });
});
