import { cx } from './cx';

export type ButtonVariant = 'primary' | 'outline' | 'success';

export const BUTTON_BASE =
  'inline-flex select-none items-center justify-center gap-2.5 rounded-bouton border-2 px-7 text-base font-bold leading-none whitespace-nowrap min-h-(--taille-bouton-mobile) sm:min-h-(--taille-bouton) transition-[transform,box-shadow,background-color] duration-(--duree-base) ease-(--ease-standard)';

/** Variantes d'un vrai <button> : les états de survol n'existent que si le bouton est actif. */
export const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-violet text-white shadow-bouton enabled:hover:-translate-y-0.5 enabled:hover:bg-violet-vif enabled:hover:shadow-doux',
  outline:
    'border-violet bg-white/60 text-violet enabled:hover:-translate-y-0.5 enabled:hover:bg-white enabled:hover:shadow-carte',
  success: 'border-succes-bord bg-succes-doux text-ink',
};

/** Variantes d'un lien (<a>) qui ressemble à un bouton : mêmes tokens, survol sans `enabled:`. */
export const LINK_VARIANTS: Record<Exclude<ButtonVariant, 'success'>, string> = {
  primary:
    'border-transparent bg-violet text-white shadow-bouton hover:-translate-y-0.5 hover:bg-violet-vif hover:shadow-doux',
  outline:
    'border-violet bg-white/60 text-violet hover:-translate-y-0.5 hover:bg-white hover:shadow-carte',
};

export function linkButtonClasses(
  variant: keyof typeof LINK_VARIANTS,
  fullWidth: boolean,
  className?: string,
): string {
  return cx(
    BUTTON_BASE,
    LINK_VARIANTS[variant],
    'cursor-pointer active:translate-y-0 active:scale-[0.98]',
    fullWidth && 'w-full',
    className,
  );
}
