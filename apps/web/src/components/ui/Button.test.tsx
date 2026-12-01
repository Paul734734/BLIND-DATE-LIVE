import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('déclenche onClick', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Continuer</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Continuer' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('est de type button par défaut', () => {
    render(<Button>Continuer</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('en chargement : désactivé, aria-busy et aucun clic', async () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Chargement…
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Chargement…' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('désactivé : aucun clic', async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Désactivé
      </Button>,
    );
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('affiche les icônes gauche et droite hors chargement', () => {
    render(
      <Button iconLeft={<i data-testid="gauche" />} iconRight={<i data-testid="droite" />}>
        Succès !
      </Button>,
    );
    expect(screen.getByTestId('gauche')).toBeInTheDocument();
    expect(screen.getByTestId('droite')).toBeInTheDocument();
  });

  it('masque les icônes pendant le chargement', () => {
    render(
      <Button loading iconLeft={<i data-testid="gauche" />} iconRight={<i data-testid="droite" />}>
        Chargement…
      </Button>,
    );
    expect(screen.queryByTestId('gauche')).not.toBeInTheDocument();
    expect(screen.queryByTestId('droite')).not.toBeInTheDocument();
  });

  it('applique pleine largeur et la zone tactile minimale', () => {
    render(<Button fullWidth>Continuer</Button>);
    const classes = screen.getByRole('button').className;
    expect(classes).toContain('w-full');
    expect(classes).toContain('min-h-(--taille-bouton-mobile)');
  });
});
