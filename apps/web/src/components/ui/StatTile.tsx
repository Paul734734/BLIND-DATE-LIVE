import type { ReactNode } from 'react';

type StatTileProps = {
  icone: ReactNode;
  libelle: string;
  valeur: string;
};

export function StatTile({ icone, libelle, valeur }: StatTileProps) {
  return (
    <div className="flex items-center gap-3 rounded-carte bg-white/80 p-4 shadow-carte">
      {icone}
      <p className="leading-tight">
        <span className="block text-xs font-medium text-ink-doux">{libelle}</span>
        <strong className="block text-lg font-extrabold text-ink">{valeur}</strong>
      </p>
    </div>
  );
}
