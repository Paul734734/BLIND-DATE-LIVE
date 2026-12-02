import { useState, type FormEvent } from 'react';
import { apiRequest } from '../../lib/api';

type Props = {
  seasonId: string;
  active: boolean;
  accessToken: string | null;
  onDone: () => void;
};

const dateLocale = (date: Date) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 16);
};

const mondayOfCurrentWeek = () => {
  const date = new Date(Date.now() + 60 * 60 * 1000);
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() - day + 1);
  return date.toISOString().slice(0, 10);
};

export function CompetitionOperationsPanel({ seasonId, active, accessToken, onDone }: Props) {
  const [coupleId, setCoupleId] = useState('');
  const [weekKey, setWeekKey] = useState(mondayOfCurrentWeek);
  const [cycleStart, setCycleStart] = useState(() =>
    dateLocale(new Date(Date.now() - 14 * 24 * 60 * 60 * 1000)),
  );
  const [cycleEnd, setCycleEnd] = useState(() => dateLocale(new Date()));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const awardWinner = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await apiRequest(
        `/admin/competition/seasons/${seasonId}/weekly-tournament-winner`,
        {
          method: 'POST',
          body: JSON.stringify({ coupleId, weekKey }),
        },
        accessToken,
      );
      setNotice('Bonus du tournoi attribué. Un seul vainqueur est accepté par semaine.');
      onDone();
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : 'Attribution du bonus impossible.',
      );
    } finally {
      setBusy(false);
    }
  };

  const applyCycle = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await apiRequest(
        `/admin/competition/seasons/${seasonId}/division-cycle`,
        {
          method: 'POST',
          body: JSON.stringify({
            cycleStart: new Date(cycleStart).toISOString(),
            cycleEnd: new Date(cycleEnd).toISOString(),
          }),
        },
        accessToken,
      );
      setNotice('Cycle de division appliqué et historisé.');
      onDone();
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : 'Calcul des divisions impossible.',
      );
    } finally {
      setBusy(false);
    }
  };

  if (!seasonId) return null;

  return (
    <div className="mt-7">
      {error ? (
        <p
          role="alert"
          className="mb-4 rounded-carte bg-rose-50 p-4 text-sm font-semibold text-rose-800"
        >
          {error}
        </p>
      ) : null}
      {notice ? (
        <p
          role="status"
          className="mb-4 rounded-carte bg-emerald-50 p-4 text-sm font-semibold text-emerald-800"
        >
          {notice}
        </p>
      ) : null}
      <div className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-carte border border-white/80 bg-white/90 p-5 shadow-carte">
          <h2 className="text-xl font-extrabold text-ink">Vainqueur du tournoi hebdomadaire</h2>
          <p className="mt-1 text-sm text-ink-doux">
            +100 PCH pour le couple et +150 XP par partenaire.
          </p>
          <form className="mt-4 grid gap-3" onSubmit={awardWinner}>
            <label className="grid gap-1 text-sm font-semibold text-ink">
              Identifiant du couple
              <input
                required
                value={coupleId}
                onChange={(event) => setCoupleId(event.target.value)}
                className="min-h-11 rounded-xl border border-violet/20 px-3"
                placeholder="UUID du couple"
              />
            </label>
            <label className="grid gap-1 text-sm font-semibold text-ink">
              Lundi de la semaine (Africa/Douala)
              <input
                required
                type="date"
                value={weekKey}
                onChange={(event) => setWeekKey(event.target.value)}
                className="min-h-11 rounded-xl border border-violet/20 px-3"
              />
            </label>
            <button
              disabled={!active || busy}
              className="min-h-11 rounded-full bg-violet px-5 text-sm font-extrabold text-white disabled:opacity-50"
            >
              Attribuer le bonus
            </button>
          </form>
        </article>

        <article className="rounded-carte border border-white/80 bg-white/90 p-5 shadow-carte">
          <h2 className="text-xl font-extrabold text-ink">Cycle de divisions</h2>
          <p className="mt-1 text-sm text-ink-doux">
            Cycle de 14 jours ; minimum de trois défis officiels validés.
          </p>
          <form className="mt-4 grid gap-3" onSubmit={applyCycle}>
            <label className="grid gap-1 text-sm font-semibold text-ink">
              Début du cycle
              <input
                required
                type="datetime-local"
                value={cycleStart}
                onChange={(event) => setCycleStart(event.target.value)}
                className="min-h-11 rounded-xl border border-violet/20 px-3"
              />
            </label>
            <label className="grid gap-1 text-sm font-semibold text-ink">
              Fin du cycle
              <input
                required
                type="datetime-local"
                value={cycleEnd}
                onChange={(event) => setCycleEnd(event.target.value)}
                className="min-h-11 rounded-xl border border-violet/20 px-3"
              />
            </label>
            <button
              disabled={!active || busy}
              className="min-h-11 rounded-full bg-violet px-5 text-sm font-extrabold text-white disabled:opacity-50"
            >
              Calculer les promotions et relégations
            </button>
          </form>
        </article>
      </div>
    </div>
  );
}
