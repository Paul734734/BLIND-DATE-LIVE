import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';
import { IconButton } from './IconButton';
import { ArrowRight, Heart } from './icons';

describe('Button', () => {
  it('est un bouton de type button par défaut et déclenche onClick', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Continuer</Button>);

    const button = screen.getByRole('button', { name: 'Continuer' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveAttribute('data-state', 'idle');

    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('affiche une icône de fin décorative', () => {
    render(<Button trailingIcon={ArrowRight}>Continuer</Button>);
    const button = screen.getByRole('button', { name: 'Continuer' });
    expect(button.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('en chargement : occupé, inactif et sans clic', async () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Chargement…
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Chargement…' });
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(button).toHaveAttribute('data-state', 'loading');
    expect(button.querySelector('svg')).toBeInTheDocument();

    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('désactivé : reste focusable, sans clic, avec sa raison accessible', async () => {
    const onClick = vi.fn();
    render(
      <Button disabled disabledReason="Complétez le formulaire." onClick={onClick}>
        Désactivé
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Désactivé' });
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(button).toHaveAccessibleDescription('Complétez le formulaire.');

    await userEvent.tab();
    expect(button).toHaveFocus();
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('la variante succès affiche une icône de validation par défaut', () => {
    render(<Button variant="success">Succès !</Button>);
    const button = screen.getByRole('button', { name: 'Succès !' });
    expect(button).toHaveAttribute('data-variant', 'success');
    expect(button.querySelector('svg')).toBeInTheDocument();
  });

  it('asChild applique le bouton à un lien et bloque la navigation quand il est désactivé', async () => {
    render(
      <>
        <Button asChild>
          <a href="/inscription">Commencer</a>
        </Button>
        <Button asChild disabled>
          <a href="/bloque">Bloqué</a>
        </Button>
      </>,
    );

    expect(screen.getByRole('link', { name: 'Commencer' })).toHaveAttribute('href', '/inscription');

    const blocked = screen.getByRole('link', { name: 'Bloqué' });
    expect(blocked).toHaveAttribute('aria-disabled', 'true');
    const notCancelled = blocked.dispatchEvent(
      new MouseEvent('click', { bubbles: true, cancelable: true }),
    );
    expect(notCancelled).toBe(false);
  });
});

describe('IconButton', () => {
  it('expose son libellé comme nom accessible et réagit au clavier', async () => {
    const onClick = vi.fn();
    render(<IconButton icon={Heart} filled label="J'aime" onClick={onClick} />);

    const button = screen.getByRole('button', { name: "J'aime" });
    button.focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(2);
    expect(button.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('désactivé : natif, sans clic', async () => {
    const onClick = vi.fn();
    render(<IconButton icon={Heart} label="J'aime" disabled onClick={onClick} />);
    await userEvent.click(screen.getByRole('button', { name: "J'aime" }));
    expect(onClick).not.toHaveBeenCalled();
  });
});
