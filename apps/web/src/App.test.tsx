import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('Page d’accueil BLIND DATE LIVE', () => {
  it('affiche le logo et la navigation principale', () => {
    render(<App />);

    expect(screen.getByAltText('Blind Date Live')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Navigation principale' })).toBeInTheDocument();
  });

  it('reprend l’accroche de la maquette et affiche les appels à l’action', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: /trouvez l’amour,\s*vivez l’aventure/i }),
    ).toBeInTheDocument();

    expect(screen.getAllByRole('link', { name: /commencer/i })).toHaveLength(2);
    expect(screen.getByRole('link', { name: /découvrir/i })).toHaveAttribute('href', '#section-concept');
  });

  it('affiche les indicateurs et la navigation basse de la maquette', () => {
    render(<App />);

    expect(screen.getByText('98%')).toBeInTheDocument();
    expect(screen.getByText('+10K')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Navigation mobile' })).toBeInTheDocument();
  });

  it('pointe vers la route Matching depuis la navigation mobile', () => {
    render(<App />);

    expect(screen.getAllByRole('link', { name: 'Matching' })[1]).toHaveAttribute(
      'href',
      '#matching',
    );
  });

  it.each([
    ['#dashboard', /couples en scène/i],
    ['#matching', /votre prochain match/i],
    ['#profil', /profil & détails/i],
    ['#messages', /^messages$/i],
    ['#couple', /notre couple/i],
    ['#defis', /^défis$/i],
    ['#evenements', /^événements$/i],
    ['#classement', /^classement$/i],
    ['#abonnement', /^abonnement$/i],
    ['#notifications', /^notifications$/i],
    ['#parametres', /^paramètres$/i],
    ['#connexion', /ravi de vous revoir/i],
    ['#inscription', /rejoignez l’aventure/i],
    ['#mot-de-passe-oublie', /récupérer mon accès/i],
    ['#reinitialisation', /réinitialiser mon accès/i],
  ])('affiche la page correspondant à %s', (route, heading) => {
    window.location.hash = route;
    render(<App />);
    expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument();
  });

  it('n’envoie pas une route inconnue vers l’accueil', () => {
    window.location.hash = '#route-inconnue';
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /route « route-inconnue » n’existe pas/i }),
    ).toBeInTheDocument();
  });
});
