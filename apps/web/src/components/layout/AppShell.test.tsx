import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { routeDepuisHash, ROUTES } from '../../lib/routes';
import { AppShell } from './AppShell';

afterEach(() => {
  window.location.hash = '';
});

describe('AppShell', () => {
  it('liste les 9 entrées de la sidebar avec l’accueil actif', () => {
    render(
      <AppShell membre={{ nom: 'Awa Mbarga', messagesNonLus: 3, notificationsNonLues: true }}>
        {(cle) => <p>page {cle}</p>}
      </AppShell>,
    );
    const nav = screen.getByRole('navigation', { name: /espace membre/i });
    expect(nav.querySelectorAll('li')).toHaveLength(9);
    expect(ROUTES).toHaveLength(9);
    expect(screen.getByText('page accueil')).toBeInTheDocument();
    expect(screen.getAllByTestId('badge-messages').length).toBeGreaterThan(0);
    expect(screen.getByTestId('point-notification')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /offre vip/i })).toBeInTheDocument();
  });

  it('suit le hash pour l’entrée active', () => {
    window.location.hash = '#defis';
    render(<AppShell membre={{ nom: 'Awa Mbarga' }}>{(cle) => <p>page {cle}</p>}</AppShell>);
    expect(screen.getByText('page defis')).toBeInTheDocument();
  });

  it('retombe sur l’accueil pour un hash inconnu', () => {
    expect(routeDepuisHash('#nimporte').cle).toBe('accueil');
  });
});
