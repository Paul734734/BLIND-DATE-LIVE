import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LiveBanner } from './LiveBanner';
import { UniverseCards } from './UniverseCards';

describe('LiveBanner', () => {
  it('est masquée sans live à venir dans le calendrier', () => {
    const { container } = render(<LiveBanner />);
    expect(container).toBeEmptyDOMElement();
  });

  it('affiche titre, horaire, badge LIVE et bouton', () => {
    render(<LiveBanner live={{ titre: 'Couples en Scène', quand: 'Ce soir • 20h00' }} />);
    expect(screen.getByRole('heading', { name: 'Couples en Scène' })).toBeInTheDocument();
    expect(screen.getByText('Ce soir • 20h00')).toBeInTheDocument();
    expect(screen.getByText('LIVE')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Voir le live' })).toHaveAttribute('href', '#lives');
  });

  it('retire la photo du présentateur si le fichier est absent', () => {
    render(<LiveBanner live={{ titre: 'x', quand: 'y' }} />);
    fireEvent.error(screen.getByRole('img', { name: /présentateur/i }));
    expect(screen.queryByRole('img', { name: /présentateur/i })).not.toBeInTheDocument();
  });
});

describe('UniverseCards', () => {
  it('affiche les 3 cartes de la maquette', () => {
    render(<UniverseCards />);
    expect(screen.getByText('Trouvez votre match idéal')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /défis/i })).toHaveAttribute('href', '#defis');
    expect(screen.getByRole('link', { name: /classement/i })).toHaveAttribute(
      'href',
      '#classement',
    );
    expect(screen.getByRole('link', { name: /matching/i })).toHaveAttribute('href', '#matching');
  });
});
