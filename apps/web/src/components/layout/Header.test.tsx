import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Header } from './Header';

describe('Header', () => {
  it('affiche les 5 entrées de la maquette et marque l’entrée active', () => {
    render(<Header />);
    const nav = screen.getByRole('navigation', { name: 'Navigation principale' });
    expect(within(nav).getByRole('link', { name: 'Accueil' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(within(nav).getByRole('button', { name: /Découvrir/ })).toBeInTheDocument();
    expect(within(nav).getByRole('button', { name: /Compétitions/ })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: 'Événements' })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: 'Classement' })).toBeInTheDocument();
  });

  it('visiteur : connexion et inscription, ni cloche ni avatar', () => {
    render(<Header />);
    expect(screen.getByRole('link', { name: 'Connexion' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'S’inscrire' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Notifications' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Mon profil' })).not.toBeInTheDocument();
  });

  it('connecté : cloche avec point et avatar', () => {
    render(<Header utilisateur={{ nom: 'Mélissa Ndiaye', notificationsNonLues: true }} />);
    expect(screen.getByRole('button', { name: 'Notifications' })).toBeInTheDocument();
    expect(screen.getByTestId('point-notification')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Mon profil' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Connexion' })).not.toBeInTheDocument();
  });

  it('connecté sans notification : pas de point', () => {
    render(<Header utilisateur={{ nom: 'Mélissa Ndiaye' }} />);
    expect(screen.queryByTestId('point-notification')).not.toBeInTheDocument();
  });

  it('ouvre le menu Découvrir, le ferme avec Échap et rend le focus', async () => {
    render(<Header />);
    const bouton = screen.getByRole('button', { name: /Découvrir/ });
    await userEvent.click(bouton);
    expect(bouton).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: 'Fonctionnement' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Présentateurs' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Règles' })).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(bouton).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('link', { name: 'Fonctionnement' })).not.toBeInTheDocument();
    expect(bouton).toHaveFocus();
  });

  it('menu Compétitions : Défis, Classements, Lives ; fermeture au clic extérieur', async () => {
    render(<Header />);
    await userEvent.click(screen.getByRole('button', { name: /Compétitions/ }));
    expect(screen.getByRole('link', { name: 'Défis' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Classements' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Lives' })).toBeInTheDocument();
    await userEvent.click(document.body);
    expect(screen.queryByRole('link', { name: 'Lives' })).not.toBeInTheDocument();
  });

  it('un seul menu ouvert à la fois', async () => {
    render(<Header />);
    await userEvent.click(screen.getByRole('button', { name: /Découvrir/ }));
    await userEvent.click(screen.getByRole('button', { name: /Compétitions/ }));
    expect(screen.queryByRole('link', { name: 'Règles' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Lives' })).toBeInTheDocument();
  });

  it('recherche : ouvre le champ, soumet le terme, Échap ferme', async () => {
    const onRecherche = vi.fn();
    render(<Header onRecherche={onRecherche} />);
    await userEvent.click(screen.getByRole('button', { name: 'Ouvrir la recherche' }));
    const champ = screen.getByRole('searchbox', { name: 'Rechercher' });
    expect(champ).toHaveFocus();
    await userEvent.type(champ, 'défi{Enter}');
    expect(onRecherche).toHaveBeenCalledWith('défi');
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
  });
});
