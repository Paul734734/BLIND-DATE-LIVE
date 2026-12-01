import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Home } from './Home';

describe('Home connecté', () => {
  it('affiche live, univers et événements de la maquette', () => {
    render(
      <Home
        live={{ titre: 'Couples en Scène', quand: 'Ce soir • 20h00' }}
        evenements={[{ id: '1', titre: 'Défi Couple Express', quand: '5 déc. • 19h00' }]}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Couples en Scène' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /ton univers bdl/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Événements à venir' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Défi Couple Express' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /participer/i })).toBeInTheDocument();
  });

  it('n’affiche ni live ni événements sans données de l’API', () => {
    render(<Home />);
    expect(screen.queryByLabelText('Live hebdomadaire')).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Événements à venir' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /ton univers bdl/i })).toBeInTheDocument();
  });
});
