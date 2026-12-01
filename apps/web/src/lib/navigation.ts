export type LienNavigation = {
  libelle: string;
  href: string;
};

export type ElementNavigation = {
  cle: string;
  libelle: string;
  href: string;
  sousMenu?: LienNavigation[];
};

export const NAVIGATION: ElementNavigation[] = [
  { cle: 'accueil', libelle: 'Accueil', href: '#accueil' },
  {
    cle: 'decouvrir',
    libelle: 'Découvrir',
    href: '#decouvrir',
    sousMenu: [
      { libelle: 'Fonctionnement', href: '#fonctionnement' },
      { libelle: 'Présentateurs', href: '#presentateurs' },
      { libelle: 'Règles', href: '#regles' },
    ],
  },
  {
    cle: 'competitions',
    libelle: 'Compétitions',
    href: '#competitions',
    sousMenu: [
      { libelle: 'Défis', href: '#defis' },
      { libelle: 'Classements', href: '#classements' },
      { libelle: 'Lives', href: '#lives' },
    ],
  },
  { cle: 'evenements', libelle: 'Événements', href: '#evenements' },
  { cle: 'classement', libelle: 'Classement', href: '#classement' },
];
