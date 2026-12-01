import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HomeHeroMobile } from './HomeHeroMobile';

describe('HomeHeroMobile', () => {
  it('reprend les textes et actions de la maquette mobile', () => {
    render(<HomeHeroMobile />);
    expect(
      screen.getByRole('heading', { level: 1, name: /trouvez l’amour, vivez l’aventure/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/rencontrez, jouez et gagnez/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Commencer' })).toHaveAttribute('href', '#inscription');
    expect(screen.getByRole('link', { name: /découvrir l’univers/i })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /couple de dos/i })).toBeInTheDocument();
  });
});
