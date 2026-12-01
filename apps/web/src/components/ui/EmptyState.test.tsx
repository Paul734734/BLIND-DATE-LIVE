import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('affiche titre, description et action', () => {
    render(
      <EmptyState
        icon="messages"
        title="Aucun message"
        description="Rien pour le moment"
        action={<button type="button">Commencer</button>}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Aucun message' })).toBeInTheDocument();
    expect(screen.getByText('Rien pour le moment')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Commencer' })).toBeInTheDocument();
  });
});
