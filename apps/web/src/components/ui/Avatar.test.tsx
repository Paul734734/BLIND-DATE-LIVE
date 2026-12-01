import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('affiche les initiales sans photo', () => {
    render(<Avatar nom="Mélissa Ndiaye" />);
    expect(screen.getByRole('img', { name: 'Mélissa Ndiaye' })).toHaveTextContent('MN');
  });

  it('affiche la photo quand elle existe', () => {
    render(<Avatar nom="Mélissa" src="/images/melissa.jpg" />);
    expect(screen.getByAltText('Mélissa')).toHaveAttribute('src', '/images/melissa.jpg');
  });
});
