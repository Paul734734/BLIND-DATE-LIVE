import { HomeHeader } from './components/home/HomeHeader';
import { HomeHero } from './components/home/HomeHero';

export function App() {
  return (
    <main className="min-h-screen overflow-hidden">
      <HomeHeader />
      <HomeHero />
    </main>
  );
}
