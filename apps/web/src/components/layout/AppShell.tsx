import type { ReactNode } from 'react';
import { useHashRoute } from '../../hooks/useHashRoute';
import { Sidebar } from './Sidebar';
import { TabBar } from './TabBar';
import { Topbar } from './Topbar';

export type Membre = {
  nom: string;
  avatar?: string;
  notificationsNonLues?: boolean;
  messagesNonLus?: number;
};

type AppShellProps = {
  membre: Membre;
  children: (routeCle: string) => ReactNode;
};

/** Coque connectée : sidebar dès 1024 px, barre d'onglets en dessous (maquette tablette). */
export function AppShell({ membre, children }: AppShellProps) {
  const route = useHashRoute();

  return (
    <div className="flex min-h-dvh">
      <Sidebar actif={route.cle} messagesNonLus={membre.messagesNonLus} />
      <div className="flex min-w-0 flex-1 flex-col pb-24 lg:pb-8">
        <Topbar
          nom={membre.nom}
          avatar={membre.avatar}
          notificationsNonLues={membre.notificationsNonLues}
        />
        <main className="flex-1 px-5 lg:px-8">{children(route.cle)}</main>
      </div>
      <TabBar actif={route.cle} connecte messagesNonLus={membre.messagesNonLus} />
    </div>
  );
}
