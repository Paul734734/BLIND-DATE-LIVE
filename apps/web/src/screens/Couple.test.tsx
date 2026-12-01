import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DEMO_COUPLE } from '../lib/demoData';
import { Couple } from './Couple';

describe('Couple', () => {
  it('reprend le contenu de la maquette', () => {
    render(<Couple couple={DEMO_COUPLE} />);
    expect(screen.getByRole('heading', { level: 1, name: /notre couple/i })).toBeInTheDocument();
    expect(screen.getByText('Ensemble depuis 23 jours')).toBeInTheDocument();
    expect(screen.getByText('Streak')).toBeInTheDocument();
    expect(screen.getByText('23 jours')).toBeInTheDocument();
    expect(screen.getByText('XP du couple')).toBeInTheDocument();
    for (const nom of ['Messagerie', 'Défis', 'Cadeaux']) {
      expect(screen.getByRole('link', { name: nom })).toBeInTheDocument();
    }
  });

  it('calcule « XP du couple » comme la somme des XP individuels', () => {
    render(<Couple couple={{ ...DEMO_COUPLE, xpPartenaires: [1300, 1150] }} />);
    expect(screen.getByText(/^2\s450$/)).toBeInTheDocument();
  });

  it('accorde les jours au singulier', () => {
    render(<Couple couple={{ ...DEMO_COUPLE, jours: 1, streak: 1 }} />);
    expect(screen.getByText('Ensemble depuis 1 jour')).toBeInTheDocument();
  });

  it('affiche un cadre neutre sans photo', () => {
    render(<Couple couple={DEMO_COUPLE} />);
    expect(screen.getByTestId('cadre-espace-reserve')).toBeInTheDocument();
  });
});
