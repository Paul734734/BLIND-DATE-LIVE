type BadgeProps = { libelle?: string };

/** Badge « En ligne » : fond prune translucide et point vert (maquette, écran Profil). */
export function BadgeEnLigne({ libelle = 'En ligne' }: BadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-bouton bg-en-ligne px-3 py-1 text-xs font-bold text-white">
      <span className="size-2 rounded-full bg-succes" aria-hidden="true" />
      {libelle}
    </span>
  );
}
