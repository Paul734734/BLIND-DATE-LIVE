import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TabBar } from './TabBar';

describe('TabBar', () => {
  it('affiche les 5 onglets de la maquette', () => {
    render(<TabBar />);
    const nav = screen.getByRole('navigation', { name: 'Navigation mobile' });
    expect(nav.querySelectorAll('li')).toHaveLength(5);
    expect(screen.getByRole('link', { name: 'Accueil' })).toHaveAttribute('aria-current', 'page');
  });

  it('verrouille les onglets membres pour le visiteur', () => {
    render(<TabBar />);
    const matching = screen.getByRole('link', { name: /matching.*réservé aux membres/i });
    expect(matching).toHaveAttribute('href', '#inscription');
    expect(screen.queryByTestId('badge-messages')).not.toBeInTheDocument();
  });

  it('donne accès aux onglets et au badge Messages pour un membre', () => {
    render(<TabBar connecte messagesNonLus={3} actif="messages" />);
    expect(screen.getByRole('link', { name: /matching/i })).toHaveAttribute('href', '#matching');
    expect(screen.getByTestId('badge-messages')).toHaveTextContent('3');
    expect(screen.getByRole('link', { name: /messages/i })).toHaveAttribute('aria-current', 'page');
  });
});
