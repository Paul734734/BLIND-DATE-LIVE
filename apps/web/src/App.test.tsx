import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('Application BLIND DATE LIVE', () => {
  it('affiche le titre principal', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /trouvez l’amour/i })).toBeInTheDocument();
  });

  it('affiche le bouton Commencer', () => {
    render(<App />);

    expect(screen.getByRole('button', { name: /commencer/i })).toBeInTheDocument();
  });
});
