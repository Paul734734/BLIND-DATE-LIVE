import { cx } from './cx';

export type ButtonVariant = 'primary' | 'outline' | 'success';

const BUTTON_COMMUN =
  'inline-flex select-none items-center justify-center gap-2.5 rounded-bouton border-2 font-bold leading-none whitespace-nowrap transition-[transform,box-shadow,background-color] duration-(--duree-base) ease-(--ease-standard)';
const TAILLE_NORMALE = 'px-7 text-base min-h-(--taille-bouton-mobile) sm:min-h-(--taille-bouton)';
const TAILLE_COMPACTE = 'px-5 text-sm min-h-(--taille-tactile)';

export const BUTTON_BASE = `${BUTTON_COMMUN} ${TAILLE_NORMALE}`;

export function buttonBase(compact = false): string {
  return compact ? `${BUTTON_COMMUN} ${TAILLE_COMPACTE}` : BUTTON_BASE;
}

/** Variantes d'un vrai <button> : les états de survol n'existent que si le bouton est actif. */
export const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-violet text-white shadow-bouton enabled:hover:-translate-y-0.5 enabled:hover:bg-violet-vif enabled:hover:shadow-doux',
  outline:
    'border-violet bg-white/60 text-violet enabled:hover:-translate-y-0.5 enabled:hover:bg-white enabled:hover:shadow-carte',
  success: 'border-succes-bord bg-succes-doux text-ink',
};

/** Variantes d'un lien (<a>) qui ressemble à un bouton : mêmes tokens, survol sans `enabled:`. */
export const LINK_VARIANTS: Record<'primary' | 'outline' | 'light', string> = {
  primary:
    'border-transparent bg-violet text-white shadow-bouton hover:-translate-y-0.5 hover:bg-violet-vif hover:shadow-doux',
  outline:
    'border-violet bg-white/60 text-violet hover:-translate-y-0.5 hover:bg-white hover:shadow-carte',
  light:
    'border-transparent bg-white text-violet shadow-bouton hover:-translate-y-0.5 hover:shadow-doux',
};

export function linkButtonClasses(
  variant: keyof typeof LINK_VARIANTS,
  fullWidth: boolean,
  className?: string,
  compact = false,
): string {
  return cx(
    buttonBase(compact),
    LINK_VARIANTS[variant],
    'cursor-pointer active:translate-y-0 active:scale-[0.98]',
    fullWidth && 'w-full',
    className,
  );
}
