import { useEffect, useState } from 'react';
import { routeDepuisHash, type Route } from '../lib/routes';

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => routeDepuisHash(window.location.hash));

  useEffect(() => {
    const maj = () => setRoute(routeDepuisHash(window.location.hash));
    window.addEventListener('hashchange', maj);
    return () => window.removeEventListener('hashchange', maj);
  }, []);

  return route;
}
