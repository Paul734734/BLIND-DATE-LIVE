import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Matching } from './Matching';

describe('Matching', () => {
  it('reprend les textes de la maquette pendant la recherche', () => {
    render(<Matching />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'On cherche votre match…' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/laissez la magie opérer/i)).toBeInTheDocument();
    expect(screen.getByText(/un match parfait se rapproche/i)).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: 'Recherche en cours' })).toBeInTheDocument();
    expect(screen.getByTestId('coeurs-concentriques')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /mascotte robot/i })).toBeInTheDocument();
  });

  it('expose la progression connue sur l’anneau', () => {
    render(<Matching progression={42} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '42');
  });

  it('propose de réessayer en cas d’erreur', async () => {
    const onReessayer = vi.fn();
    render(<Matching etat="erreur" onReessayer={onReessayer} />);
    expect(screen.getByRole('alert')).toHaveTextContent(/réseau/i);
    await userEvent.click(screen.getByRole('button', { name: 'Réessayer' }));
    expect(onReessayer).toHaveBeenCalledOnce();
  });

  it('affiche l’état « aucun résultat »', () => {
    render(<Matching etat="vide" />);
    expect(screen.getByRole('heading', { name: /aucun match/i })).toBeInTheDocument();
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  });
});
