import type { IconName } from '../components/ui/Icon';

export type Route = {
  cle: string;
  libelle: string;
  href: string;
  icone: IconName;
  /** Réservée aux membres : un visiteur est renvoyé vers l'inscription (cahier §2). */
  membre: boolean;
};

/** Les 9 entrées de la sidebar de la maquette (tablette). */
export const ROUTES: Route[] = [
  { cle: 'accueil', libelle: 'Accueil', href: '#accueil', icone: 'accueil', membre: false },
  { cle: 'matching', libelle: 'Matching', href: '#matching', icone: 'coeur', membre: true },
  { cle: 'messages', libelle: 'Messages', href: '#messages', icone: 'messages', membre: true },
  { cle: 'defis', libelle: 'Défis', href: '#defis', icone: 'defis', membre: true },
  {
    cle: 'evenements',
    libelle: 'Événements',
    href: '#evenements',
    icone: 'evenements',
    membre: true,
  },
  {
    cle: 'classement',
    libelle: 'Classement',
    href: '#classement',
    icone: 'classement',
    membre: true,
  },
  { cle: 'couple', libelle: 'Mon Couple', href: '#couple', icone: 'couple', membre: true },
  {
    cle: 'abonnement',
    libelle: 'Abonnement',
    href: '#abonnement',
    icone: 'abonnement',
    membre: true,
  },
  {
    cle: 'parametres',
    libelle: 'Paramètres',
    href: '#parametres',
    icone: 'parametres',
    membre: true,
  },
];

export function routeDepuisHash(hash: string): Route {
  const cle = hash.replace(/^#/, '');
  return ROUTES.find((route) => route.cle === cle) ?? ROUTES[0]!;
}
