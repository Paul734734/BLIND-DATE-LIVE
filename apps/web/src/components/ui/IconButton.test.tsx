import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconButton } from './IconButton';

describe('IconButton', () => {
  it('expose son libellé accessible', () => {
    render(<IconButton icon="envoyer" label="Envoyer" />);
    expect(screen.getByRole('button', { name: 'Envoyer' })).toBeInTheDocument();
  });

  it('déclenche onClick', async () => {
    const onClick = vi.fn();
    render(<IconButton icon="cadeau" label="Offrir un cadeau" onClick={onClick} />);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('expose aria-pressed et remplit le cœur quand activé', () => {
    const { container } = render(<IconButton icon="coeur" label="Aimer" pressed />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
    expect(container.querySelector('svg')).toHaveAttribute('fill', 'currentColor');
  });

  it('cœur contour par défaut', () => {
    const { container } = render(<IconButton icon="coeur" label="Favori" />);
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-pressed');
    expect(container.querySelector('svg')).toHaveAttribute('fill', 'none');
  });

  it('désactivé : aucun clic', async () => {
    const onClick = vi.fn();
    render(<IconButton icon="envoyer" label="Envoyer" disabled onClick={onClick} />);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });
});
