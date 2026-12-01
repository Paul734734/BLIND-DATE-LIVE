import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../auth/useAuth';
import { apiRequest } from '../lib/api';

type Challenge = {
  id: string;
  title: string;
  description: string | null;
  type: 'INDIVIDUAL' | 'DUO' | 'AI_SURPRISE';
  isMain: boolean;
  opensAt: string;
  closesAt: string;
  participation: { id: string; status: string; submittedByMe: boolean } | null;
};

type Progress = {
  xp: number;
  couple: {
    id: string;
    division: 'BRONZE' | 'SILVER' | 'GOLD';
    pchThisWeek: number;
    pcsSeasonTotal: number;
  } | null;
};

type Ranking = {
  rank: number;
  coupleId: string;
  pch: number;
  division: 'BRONZE' | 'SILVER' | 'GOLD';
  partners: string[];
};

const DIVISION_LABELS = {
  BRONZE: 'Bronze',
  SILVER: 'Argent',
  GOLD: 'Or',
};

const TYPE_LABELS = {
  INDIVIDUAL: 'Défi individuel',
  DUO: 'Défi en duo',
  AI_SURPRISE: 'Surprise',
};

const formaterNombre = (value: number) =>
  new Intl.NumberFormat('fr-FR').format(value);

const formaterDate = (value: string) =>
  new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));

export function CompetitionPage({ classement = false }: { classement?: boolean }) {
  const { accessToken } = useAuth();
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [ranking, setRanking] = useState<Ranking[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [responses, setResponses] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [challengeData, progressData, rankingData] = await Promise.all([
        apiRequest<Challenge[]>('/competition/challenges', {}, accessToken),
        apiRequest<Progress>('/competition/me/progress', {}, accessToken),
        apiRequest<Ranking[]>('/competition/leaderboards/weekly', {}, accessToken),
      ]);
      setChallenges(challengeData);
      setProgress(progressData);
      setRanking(rankingData);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Impossible de charger les données de compétition.',
      );
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    void load();
  }, [load]);

  const participate = async (challengeId: string) => {
    setBusyId(challengeId);
    setError(null);
    setNotice(null);
    try {
      await apiRequest(
        `/competition/challenges/${challengeId}/participate`,
        { method: 'POST' },
        accessToken,
      );
      setNotice('Votre couple est inscrit à ce défi.');
      await load();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'L’inscription au défi a échoué.',
      );
    } finally {
      setBusyId(null);
    }
  };

  const submitResponse = async (participationId: string, challengeId: string) => {
    const response = responses[challengeId]?.trim();
    if (!response) {
      setError('Saisissez votre réponse avant de l’envoyer.');
      return;
    }
    setBusyId(challengeId);
    setError(null);
    setNotice(null);
    try {
      await apiRequest(
        `/competition/participations/${participationId}/submit`,
        { method: 'POST', body: JSON.stringify({ response }) },
        accessToken,
      );
      setNotice('Votre réponse a été enregistrée. Votre partenaire doit également répondre.');
      setResponses((current) => ({ ...current, [challengeId]: '' }));
      await load();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'L’envoi de la réponse a échoué.',
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className="mx-auto max-w-6xl py-7 sm:py-10">
      <div
        className="rounded-cadre bg-gradient-to-r from-violet-nuit to-violet-halo p-6 text-white shadow-doux sm:p-9"
      >
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-white/75">
          Compétition officielle
        </p>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          {classement ? 'Classement hebdomadaire' : 'Défis & progression'}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/90">
          Participez aux défis officiels, faites progresser votre couple et
          gagnez des points selon le règlement. Les résultats sont validés par
          le serveur.
        </p>
      </div>

      {error ? (
        <div
          role="alert"
          className="mt-5 rounded-carte border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-800"
        >
          {error}
        </div>
      ) : null}
      {notice ? (
        <div
          role="status"
          className="mt-5 rounded-carte border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800"
        >
          {notice}
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <article className="rounded-carte border border-white/80 bg-white/90 p-5 shadow-carte">
          <p className="text-sm font-semibold text-ink-doux">XP cumulés</p>
          <p className="mt-2 text-3xl font-extrabold text-violet">
            {formaterNombre(progress?.xp ?? 0)}
          </p>
          <p className="mt-1 text-xs text-ink-doux">Progression individuelle permanente</p>
        </article>
        <article className="rounded-carte border border-white/80 bg-white/90 p-5 shadow-carte">
          <p className="text-sm font-semibold text-ink-doux">PCH cette semaine</p>
          <p className="mt-2 text-3xl font-extrabold text-violet">
            {formaterNombre(progress?.couple?.pchThisWeek ?? 0)}
          </p>
          <p className="mt-1 text-xs text-ink-doux">Points compétitifs hebdomadaires</p>
        </article>
        <article className="rounded-carte border border-white/80 bg-white/90 p-5 shadow-carte">
          <p className="text-sm font-semibold text-ink-doux">Division actuelle</p>
          <p className="mt-2 text-3xl font-extrabold text-violet">
            {progress?.couple ? DIVISION_LABELS[progress.couple.division] : '—'}
          </p>
          <p className="mt-1 text-xs text-ink-doux">
            PCS saison : {formaterNombre(progress?.couple?.pcsSeasonTotal ?? 0)}
          </p>
        </article>
      </div>

      <div className="mt-8 grid gap-7 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-ink">Défis ouverts</h2>
              <p className="mt-1 text-sm text-ink-doux">
                Les règles et le calendrier sont publiés avant participation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void load()}
              className="min-h-11 rounded-full border border-violet/20 px-4 text-sm font-bold text-violet hover:bg-white"
            >
              Actualiser
            </button>
          </div>

          {loading ? (
            <p className="rounded-carte bg-white/80 p-6 text-sm text-ink-doux">
              Chargement des défis…
            </p>
          ) : challenges.length === 0 ? (
            <p className="rounded-carte bg-white/80 p-6 text-sm text-ink-doux">
              Aucun défi ouvert pour le moment. Les prochains défis officiels apparaîtront ici.
            </p>
          ) : (
            <div className="grid gap-4">
              {challenges.map((challenge) => (
                <article
                  key={challenge.id}
                  className="rounded-carte border border-white/80 bg-white/90 p-5 shadow-carte"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-tag px-3 py-1 text-xs font-bold text-violet">
                      {TYPE_LABELS[challenge.type]}
                    </span>
                    {challenge.isMain ? (
                      <span
                        className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800"
                      >
                        Défi principal ×2
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold text-ink">{challenge.title}</h3>
                  {challenge.description ? (
                    <p className="mt-2 text-sm leading-relaxed text-ink-doux">
                      {challenge.description}
                    </p>
                  ) : null}
                  <p className="mt-3 text-xs font-semibold text-ink-doux">
                    Clôture : {formaterDate(challenge.closesAt)}
                  </p>
                  {!challenge.participation ? (
                    <button
                      type="button"
                      disabled={busyId === challenge.id || !progress?.couple}
                      onClick={() => void participate(challenge.id)}
                      className="mt-4 min-h-11 w-full rounded-full bg-violet px-5 text-sm font-extrabold text-white transition hover:bg-violet-vif disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                    >
                      {busyId === challenge.id ? 'Inscription…' : 'Inscrire mon couple'}
                    </button>
                  ) : challenge.participation.status === 'VALIDATED' ? (
                    <p
                      className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-800"
                    >
                      Résultat validé par l’équipe.
                    </p>
                  ) : challenge.participation.status === 'REJECTED' ||
                    challenge.participation.status === 'VOIDED' ? (
                    <p
                      className="mt-4 rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-800"
                    >
                      Cette participation n’a pas été validée.
                    </p>
                  ) : challenge.participation.submittedByMe ? (
                    <p className="mt-4 rounded-xl bg-tag/70 p-3 text-sm font-semibold text-violet">
                      Votre réponse est enregistrée. Votre partenaire doit également répondre.
                    </p>
                  ) : (
                    <div className="mt-4">
                      <label
                        htmlFor={`response-${challenge.id}`}
                        className="mb-2 block text-sm font-bold text-ink"
                      >
                        Votre réponse
                      </label>
                      <textarea
                        id={`response-${challenge.id}`}
                        rows={3}
                        maxLength={5000}
                        value={responses[challenge.id] ?? ''}
                        onChange={(event) =>
                          setResponses((current) => ({
                            ...current,
                            [challenge.id]: event.target.value,
                          }))
                        }
                        className="w-full rounded-carte border border-violet/20 bg-white p-3 text-sm text-ink outline-none focus:border-violet"
                        placeholder="Écrivez votre réponse…"
                      />
                      <button
                        type="button"
                        disabled={busyId === challenge.id || !responses[challenge.id]?.trim()}
                        onClick={() =>
                          void submitResponse(challenge.participation!.id, challenge.id)
                        }
                        className="mt-3 min-h-11 w-full rounded-full bg-violet px-5 text-sm font-extrabold text-white transition hover:bg-violet-vif disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                      >
                        {busyId === challenge.id ? 'Envoi…' : 'Envoyer ma réponse'}
                      </button>
                    </div>
                  )}
                  {!progress?.couple ? (
                    <p className="mt-2 text-xs text-ink-doux">
                      Un couple actif est nécessaire pour participer.
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          )}
        </div>

        <aside className="rounded-carte border border-white/80 bg-white/90 p-5 shadow-carte">
          <h2 className="text-xl font-extrabold text-ink">Top couples de la semaine</h2>
          <p className="mt-1 text-sm text-ink-doux">Classement calculé à partir des PCH validés.</p>
          {loading ? (
            <p className="mt-5 text-sm text-ink-doux">Chargement du classement…</p>
          ) : ranking.length === 0 ? (
            <p className="mt-5 rounded-carte bg-tag/60 p-4 text-sm text-ink-doux">
              Le classement sera affiché dès que les premiers résultats seront validés.
            </p>
          ) : (
            <ol className="mt-5 divide-y divide-violet/10">
              {ranking.slice(0, 10).map((entry) => (
                <li key={entry.coupleId} className="flex items-center gap-3 py-3">
                  <span
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-tag text-sm font-extrabold text-violet"
                  >
                    {entry.rank}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-ink">
                      {entry.partners.join(' & ')}
                    </p>
                    <p className="text-xs text-ink-doux">{DIVISION_LABELS[entry.division]}</p>
                  </div>
                  <strong className="text-sm text-violet">{formaterNombre(entry.pch)} PCH</strong>
                </li>
              ))}
            </ol>
          )}
          <p className="mt-4 text-xs leading-relaxed text-ink-doux">
            Le statut VIP, les dépenses et les cadeaux ne donnent aucun avantage dans ce classement.
          </p>
        </aside>
      </div>
    </section>
  );
}
