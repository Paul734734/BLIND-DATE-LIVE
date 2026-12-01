import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DEMO_PROFIL } from '../lib/demoData';
import { ProfileDetail } from './ProfileDetail';

describe('ProfileDetail', () => {
  it('reprend le contenu de la maquette', () => {
    render(<ProfileDetail profil={DEMO_PROFIL} />);
    expect(screen.getByRole('heading', { level: 1, name: /Mélissa, 22 ans/ })).toBeInTheDocument();
    expect(screen.getByLabelText('Profil vérifié')).toBeInTheDocument();
    expect(screen.getByText('En ligne')).toBeInTheDocument();
    expect(screen.getByText('Yaoundé')).toBeInTheDocument();
    for (const tag of ['Voyage', 'Musique', 'Gaming', '+2']) {
      expect(screen.getByText(tag)).toBeInTheDocument();
    }
    expect(screen.getByRole('heading', { name: 'À propos de moi' })).toBeInTheDocument();
  });

  it('masque la distance par défaut', () => {
    const { rerender } = render(<ProfileDetail profil={DEMO_PROFIL} />);
    expect(screen.queryByText('1.2 km')).not.toBeInTheDocument();
    rerender(<ProfileDetail profil={DEMO_PROFIL} afficherDistance />);
    expect(screen.getByText('1.2 km')).toBeInTheDocument();
  });

  it('déclenche refuser et aimer', async () => {
    const onRefuser = vi.fn();
    const onAimer = vi.fn();
    render(<ProfileDetail profil={DEMO_PROFIL} onRefuser={onRefuser} onAimer={onAimer} />);
    await userEvent.click(screen.getByRole('button', { name: 'Refuser' }));
    await userEvent.click(screen.getByRole('button', { name: 'Aimer' }));
    expect(onRefuser).toHaveBeenCalledOnce();
    expect(onAimer).toHaveBeenCalledOnce();
  });

  it('affiche un espace réservé neutre si la photo est absente ou illisible', () => {
    const { rerender } = render(<ProfileDetail profil={DEMO_PROFIL} />);
    expect(screen.getByTestId('photo-espace-reserve')).toBeInTheDocument();
    rerender(<ProfileDetail profil={{ ...DEMO_PROFIL, photo: '/introuvable.jpg' }} />);
    fireEvent.error(screen.getByAltText('Photo de Mélissa'));
    expect(screen.getByTestId('photo-espace-reserve')).toBeInTheDocument();
  });
});
