import { Avatar } from './Avatar';

export type Personne = { nom: string; src?: string };

type AvatarStackProps = {
  personnes: Personne[];
  taille?: number;
  max?: number;
};

export function AvatarStack({ personnes, taille = 40, max = 4 }: AvatarStackProps) {
  return (
    <ul className="flex items-center" aria-label="Membres de la communauté">
      {personnes.slice(0, max).map((personne, index) => (
        <li key={`${personne.nom}-${index}`} className={index === 0 ? '' : '-ml-3'}>
          <Avatar nom={personne.nom} src={personne.src} taille={taille} />
        </li>
      ))}
    </ul>
  );
}
