import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import type { AuthUser } from '../auth/useAuth';

type MemberHomeProps = {
  user: AuthUser;
  onLogout: () => void;
};

export function MemberHome({ user, onLogout }: MemberHomeProps) {
  return (
    <section className="mx-auto max-w-5xl py-8 sm:py-12">
      <div className="rounded-cadre bg-gradient-to-r from-violet-nuit to-violet-halo p-6 text-white shadow-doux sm:p-9">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/80">Votre espace</p>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          Bienvenue{user.firstName ? `, ${user.firstName}` : ''} !
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
          Votre compte est activé. Nous préparons progressivement les espaces de rencontre, de
          couple et de compétition.
        </p>
      </div>

      <div className="mt-7 grid gap-4 md:grid-cols-2">
        <article className="rounded-carte border border-white/80 bg-white/85 p-6 shadow-carte">
          <span className="grid size-12 place-items-center rounded-2xl bg-tag text-violet">
            <Icon name="profil" size={24} />
          </span>
          <h2 className="mt-4 text-lg font-extrabold text-ink">Votre compte</h2>
          <p className="mt-2 text-sm text-ink-doux">Téléphone vérifié : {user.phone}</p>
          <p className="mt-1 text-sm text-ink-doux">Statut : {user.status}</p>
        </article>

        <article className="rounded-carte border border-white/80 bg-white/85 p-6 shadow-carte">
          <span className="grid size-12 place-items-center rounded-2xl bg-tag text-violet">
            <Icon name="coeur" size={24} />
          </span>
          <h2 className="mt-4 text-lg font-extrabold text-ink">Prochaine étape</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-doux">
            Le profil détaillé, les préférences et le questionnaire de compatibilité seront activés
            dans les prochains modules.
          </p>
        </article>
      </div>

      {['COMPETITION_ADMIN', 'DIRECTION', 'SUPER_ADMIN'].includes(user.role) ? (
        <div className="mt-6 flex justify-end">
          <a
            href="#admin-competition"
            className="inline-flex min-h-11 items-center rounded-full bg-violet px-5 text-sm font-extrabold text-white hover:bg-violet-vif"
          >
            Administration des compétitions
          </a>
        </div>
      ) : null}

      <div className="mt-8 flex justify-end">
        <Button variant="outline" onClick={onLogout}>
          Se déconnecter
        </Button>
      </div>
    </section>
  );
}
