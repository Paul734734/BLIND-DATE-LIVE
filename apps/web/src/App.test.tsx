import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { AuthProvider } from './auth/AuthContext';

describe('Page d’accueil BLIND DATE LIVE', () => {
  it('affiche le logo et la navigation principale', () => {
    render(
      <AuthProvider>
        <App />
      </AuthProvider>,
    );
    expect(screen.getAllByAltText('Blind Date Live').length).toBeGreaterThan(0);
    expect(screen.getByRole('navigation', { name: 'Navigation principale' })).toBeInTheDocument();
  });

  it('affiche le titre et les boutons de la section principale', () => {
    render(<App />);
    // Deux mises en page (desktop et mobile) sont rendues ; le CSS n'en affiche qu'une.
    expect(
      screen.getAllByRole('heading', { level: 1, name: /trouvez l’amour, vivez l’aventure/i }),
    ).toHaveLength(2);
    for (const lien of screen.getAllByRole('link', { name: /^commencer/i })) {
      expect(lien).toHaveAttribute('href', '#inscription');
    }
    expect(screen.getAllByRole('link', { name: /^découvrir/i }).length).toBeGreaterThan(0);
  });
});
