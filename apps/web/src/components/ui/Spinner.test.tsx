import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Spinner } from './Spinner';

describe('Spinner', () => {
  it('est décoratif sans libellé', () => {
    const { container } = render(<Spinner />);
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('annonce son état avec un libellé', () => {
    render(<Spinner label="Chargement" />);
    expect(screen.getByRole('status', { name: 'Chargement' })).toBeInTheDocument();
  });
});
