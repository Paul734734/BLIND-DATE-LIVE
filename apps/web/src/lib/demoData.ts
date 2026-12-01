import type { Personne } from '../components/ui/AvatarStack';

/**
 * Mode démo : affiche les valeurs de la maquette pour les comparer pixel à pixel.
 * Actif uniquement en développement avec VITE_DEMO_DATA=true ; jamais dans une version publiée
 * (le cahier ne garantit aucun de ces chiffres, voir étape 0, Q4).
 */
export const MODE_DEMO: boolean = import.meta.env.DEV && import.meta.env.VITE_DEMO_DATA === 'true';

export type Communaute = { total: string; avatars: Personne[] };

export const DEMO_COMMUNAUTE: Communaute = {
  total: '+250K',
  avatars: [
    { nom: 'Awa Mbarga' },
    { nom: 'Kevin Ndong' },
    { nom: 'Linda Fotso' },
    { nom: 'Yann Tchoua' },
  ],
};

export type Statistiques = { compatibilite?: string; couples?: string };

export const DEMO_STATISTIQUES: Statistiques = { compatibilite: '98 %', couples: '+10K' };

/** Membre fictif du mode démo (accueil connecté, coque tablette). */
export const DEMO_MEMBRE = {
  nom: 'Mélissa Nkou',
  notificationsNonLues: true,
  messagesNonLus: 3,
};

export type LiveAVenir = { titre: string; quand: string };

/** Libellés de la maquette, utilisés comme exemple en développement uniquement (Q14). */
export const DEMO_LIVE: LiveAVenir = { titre: 'Couples en Scène', quand: 'Ce soir • 20h00' };

export const DEMO_EVENEMENTS = [
  { id: 'demo-1', titre: 'Défi Couple Express', quand: '5 déc. • 19h00' },
];

export type Profil = {
  prenom: string;
  age: number;
  ville: string;
  distance?: string;
  tags: string[];
  apropos: string;
  photo?: string;
  enLigne?: boolean;
  verifie?: boolean;
};

export const DEMO_PROFIL: Profil = {
  prenom: 'Mélissa',
  age: 22,
  ville: 'Yaoundé',
  distance: '1.2 km',
  tags: ['Voyage', 'Musique', 'Gaming', 'Danse', 'Cuisine'],
  apropos: 'Une fille simple, qui croit en l’amour vrai et qui adore les défis 💜',
  enLigne: true,
  verifie: true,
};

export type CoupleInfo = {
  /** Jours depuis la formation du couple. */
  jours: number;
  /** Jours consécutifs avec un défi officiel terminé ; affichage seul, sans effet sur les points. */
  streak: number;
  /** XP individuels des deux partenaires : « XP du couple » en est la somme (cahier §9.1). */
  xpPartenaires: [number, number];
  photo?: string;
};

export const DEMO_COUPLE: CoupleInfo = { jours: 23, streak: 23, xpPartenaires: [1300, 1150] };
