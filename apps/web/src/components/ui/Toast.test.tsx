import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Toast } from './Toast';

describe('Toast', () => {
  it('succès : role status et bouton de fermeture', async () => {
    const onClose = vi.fn();
    render(
      <Toast variant="succes" onClose={onClose}>
        Profil enregistré avec succès !
      </Toast>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Profil enregistré avec succès !');
    await userEvent.click(screen.getByRole('button', { name: 'Fermer la notification' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('erreur : role alert et bouton de relance', async () => {
    const onRetry = vi.fn();
    render(
      <Toast variant="erreur" onRetry={onRetry}>
        Connexion perdue. Vérifiez votre réseau.
      </Toast>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Connexion perdue');
    await userEvent.click(screen.getByRole('button', { name: 'Réessayer' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('erreur sans relance : propose de fermer', () => {
    render(
      <Toast variant="erreur" onClose={() => undefined}>
        Erreur
      </Toast>,
    );
    expect(screen.getByRole('button', { name: 'Fermer la notification' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Réessayer' })).not.toBeInTheDocument();
  });
});
