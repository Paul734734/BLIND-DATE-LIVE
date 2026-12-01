import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatsBar } from './StatsBar';
import { HomeHero } from './HomeHero';

describe('StatsBar', () => {
  it('est masquée sans chiffre réel', () => {
    const { container } = render(<StatsBar />);
    expect(container).toBeEmptyDOMElement();
  });

  it('affiche les trois indicateurs avec les valeurs fournies', () => {
    render(<StatsBar statistiques={{ compatibilite: '91 %', couples: '1 200' }} />);
    expect(screen.getByText('91 %')).toBeInTheDocument();
    expect(screen.getByText('Compatibilité')).toBeInTheDocument();
    expect(screen.getByText('1 200')).toBeInTheDocument();
    expect(screen.getByText('Couples')).toBeInTheDocument();
    expect(screen.getByText('Chaque semaine')).toBeInTheDocument();
  });

  it('n’invente aucun chiffre manquant', () => {
    render(<StatsBar statistiques={{ couples: '40' }} />);
    expect(screen.queryByText('Compatibilité')).not.toBeInTheDocument();
    expect(screen.getByText('Couples')).toBeInTheDocument();
  });

  it('est intégrée au hero seulement quand des statistiques sont fournies', () => {
    const { rerender } = render(<HomeHero />);
    expect(screen.queryByLabelText(/en chiffres/i)).not.toBeInTheDocument();
    rerender(<HomeHero statistiques={{ couples: '40' }} />);
    expect(screen.getByLabelText(/en chiffres/i)).toBeInTheDocument();
  });
});
