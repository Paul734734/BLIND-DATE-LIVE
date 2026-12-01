import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Icon } from './Icon';

describe('Icon', () => {
  it('est décorative par défaut', () => {
    const { container } = render(<Icon name="accueil" />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('devient une image accessible avec un libellé', () => {
    render(<Icon name="cloche" label="Notifications" />);
    expect(screen.getByRole('img', { name: 'Notifications' })).toBeInTheDocument();
  });

  it('trait de 2 px, taille personnalisable, variante pleine', () => {
    const { container } = render(<Icon name="coeur" size={32} filled />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('stroke-width', '2');
    expect(svg).toHaveAttribute('width', '32');
    expect(svg).toHaveAttribute('fill', 'currentColor');
  });
});
