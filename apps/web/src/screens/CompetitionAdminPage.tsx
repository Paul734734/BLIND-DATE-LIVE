import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useAuth } from '../auth/useAuth';
import { apiRequest } from '../lib/api';
import { CompetitionOperationsPanel } from '../components/competition/CompetitionOperationsPanel';

type Season = {
  id: string;
  number: number;
  name: string;
  status: string;
  startsAt: string;
  endsAt: string;
  _count: { challenges: number };
};

type Challenge = {
  id: string;
  title: string;
  type: 'INDIVIDUAL' | 'DUO' | 'AI_SURPRISE';
  isMain: boolean;
  status: string;
  opensAt: string;
  closesAt: string;
  rubric: Record<string, unknown>;
  _count: { participations: number };
};

type Participation = {
  id: string;
  status: string;
  scoreA: number | null;
  scoreB: number | null;
  coupleScore: number | null;
  participationValid: boolean;
  objectiveAchieved: boolean;
  victory: boolean;
  couple: {
    id: string;
    userA: { firstName: string | null };
    userB: { firstName: string | null };
  };
  submissions: Array<{
    id: string;
    response: { text?: string };
    submittedAt: string;
    user: { firstName: string | null };
  }>;
};

const ROLE_ADMIN = ['COMPETITION_ADMIN', 'DIRECTION', 'SUPER_ADMIN'];

const formaterDate = (value: string) =>
  new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));

const dateLocale = (date: Date) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 16);
};

export function CompetitionAdminPage() {
  const { accessToken, user } = useAuth();
  const [seasons, setSeasons] = useState<Season[]>([]);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [participations, setParticipations] = useState<Participation[]>([]);
  const [seasonId, setSeasonId] = useState('');
  const [challengeId, setChallengeId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [seasonName, setSeasonName] = useState('Saison 1');
  const [seasonNumber, setSeasonNumber] = useState('1');
  const [seasonStart, setSeasonStart] = useState(() =>
    dateLocale(new Date(Date.now() + 86_400_000)),
  );
  const [seasonEnd, setSeasonEnd] = useState(() =>
    dateLocale(new Date(Date.now() + 71 * 86_400_000)),
  );
  const [challengeTitle, setChallengeTitle] = useState('');
  const [challengeType, setChallengeType] = useState<Challenge['type']>('DUO');
  const [challengeMain, setChallengeMain] = useState(false);
  const [challengeStart, setChallengeStart] = useState(() =>
    dateLocale(new Date(Date.now() + 2 * 86_400_000)),
  );
  const [challengeEnd, setChallengeEnd] = useState(() =>
    dateLocale(new Date(Date.now() + 3 * 86_400_000)),
  );
  const [rubric, setRubric] = useState('{"criteria":[{"name":"Qualité","weight":100}]}');

  const loadSeasons = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiRequest<Season[]>('/admin/competition/seasons', {}, accessToken);
      setSeasons(data);
      if (!seasonId && data.length > 0) {
        setSeasonId(data[0]?.id ?? '');
      }
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : 'Chargement des saisons impossible.',
      );
    } finally {
      setLoading(false);
    }
  }, [accessToken, seasonId]);

  const loadChallenges = useCallback(async () => {
    if (!seasonId) {
      setChallenges([]);
      return;
    }
    try {
      const data = await apiRequest<Challenge[]>(
        `/admin/competition/seasons/${seasonId}/challenges`,
        {},
        accessToken,
      );
      setChallenges(data);
      if (!data.some((challenge) => challenge.id === challengeId)) {
        setChallengeId(data[0]?.id ?? '');
      }
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : 'Chargement des défis impossible.',
      );
    }
  }, [accessToken, challengeId, seasonId]);

  const loadParticipations = useCallback(async () => {
    if (!challengeId) {
      setParticipations([]);
      return;
    }
    try {
      const data = await apiRequest<Participation[]>(
        `/admin/competition/challenges/${challengeId}/participations`,
        {},
        accessToken,
      );
      setParticipations(data);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Chargement des participations impossible.',
      );
    }
  }, [accessToken, challengeId]);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadSeasons(), 0);
    return () => window.clearTimeout(timer);
  }, [loadSeasons]);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadChallenges(), 0);
    return () => window.clearTimeout(timer);
  }, [loadChallenges]);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadParticipations(), 0);
    return () => window.clearTimeout(timer);
  }, [loadParticipations]);

  const runAction = async (action: () => Promise<unknown>, message: string) => {
    setError(null);
    setNotice(null);
    try {
      await action();
      setNotice(message);
      await loadSeasons();
      await loadChallenges();
      await loadParticipations();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'L’opération a échoué.');
    }
  };

  const createSeason = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await runAction(async () => {
      const created = await apiRequest<Season>(
        '/admin/competition/seasons',
        {
          method: 'POST',
          body: JSON.stringify({
            number: Number(seasonNumber),
            name: seasonName,
            rulesVersion: '1.0',
            startsAt: new Date(seasonStart).toISOString(),
            endsAt: new Date(seasonEnd).toISOString(),
          }),
        },
        accessToken,
      );
      setSeasonId(created.id);
    }, 'Saison créée. Vérifiez les dates et publiez les défis avant de l’activer.');
  };

  const createChallenge = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let rubricData: Record<string, unknown>;
    try {
      rubricData = JSON.parse(rubric) as Record<string, unknown>;
    } catch {
      setError('Le barème doit être un objet JSON valide.');
      return;
    }
    if (!seasonId) {
      setError('Créez ou sélectionnez une saison.');
      return;
    }
    await runAction(async () => {
      const created = await apiRequest<Challenge>(
        '/admin/competition/challenges',
        {
          method: 'POST',
          body: JSON.stringify({
            seasonId,
            title: challengeTitle,
            type: challengeType,
            isMain: challengeMain,
            opensAt: new Date(challengeStart).toISOString(),
            closesAt: new Date(challengeEnd).toISOString(),
            rubric: rubricData,
          }),
        },
        accessToken,
      );
      setChallengeId(created.id);
      setChallengeTitle('');
    }, 'Défi créé en brouillon. Publiez-le après vérification du barème.');
  };

  const seasonAction = (action: 'publish' | 'activate' | 'complete') => {
    const labels = {
      publish: 'Saison publiée.',
      activate: 'Saison activée.',
      complete: 'Saison clôturée.',
    };
    void runAction(
      () =>
        apiRequest(
          `/admin/competition/seasons/${seasonId}/${action}`,
          { method: 'POST' },
          accessToken,
        ),
      labels[action],
    );
  };

  const challengeAction = (action: 'publish' | 'close') => {
    void runAction(
      () =>
        apiRequest(
          `/admin/competition/challenges/${challengeId}/${action}`,
          { method: 'POST' },
          accessToken,
        ),
      action === 'publish' ? 'Défi publié.' : 'Défi clôturé.',
    );
  };

  const evaluate = async (
    event: React.FormEvent<HTMLFormElement>,
    participation: Participation,
  ) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const scoreAValue = String(data.get('scoreA') ?? '').trim();
    const scoreBValue = String(data.get('scoreB') ?? '').trim();
    await runAction(
      () =>
        apiRequest(
          `/admin/competition/participations/${participation.id}/evaluate`,
          {
            method: 'POST',
            body: JSON.stringify({
              participationValid: data.get('participationValid') === 'on',
              objectiveAchieved: data.get('objectiveAchieved') === 'on',
              victory: data.get('victory') === 'on',
              ...(scoreAValue ? { scoreA: Number(scoreAValue) } : {}),
              ...(scoreBValue ? { scoreB: Number(scoreBValue) } : {}),
            }),
          },
          accessToken,
        ),
      'Résultat enregistré et points attribués par le serveur.',
    );
  };

  if (!user || !ROLE_ADMIN.includes(user.role)) {
    return (
      <section className="mx-auto max-w-2xl py-16 text-center">
        <h1 className="text-2xl font-extrabold text-ink">Accès réservé</h1>
        <p className="mt-2 text-sm text-ink-doux">
          Votre compte ne possède pas les droits d’administration de la compétition.
        </p>
      </section>
    );
  }

  const selectedSeason = seasons.find((season) => season.id === seasonId);
  const selectedChallenge = challenges.find((challenge) => challenge.id === challengeId);

  return (
    <section className="mx-auto max-w-6xl py-7 sm:py-10">
      <div className="rounded-cadre bg-gradient-to-r from-violet-nuit to-violet-halo p-6 text-white shadow-doux sm:p-9">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-white/75">
          Administration
        </p>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">Compétitions</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/90">
          Gérez les saisons, publiez les défis et examinez les réponses des deux partenaires avant
          de valider les résultats.
        </p>
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-5 rounded-carte bg-rose-50 p-4 text-sm font-semibold text-rose-800"
        >
          {error}
        </p>
      ) : null}
      {notice ? (
        <p
          role="status"
          className="mt-5 rounded-carte bg-emerald-50 p-4 text-sm font-semibold text-emerald-800"
        >
          {notice}
        </p>
      ) : null}

      <div className="mt-7 grid gap-6 lg:grid-cols-2">
        <article className="rounded-carte border border-white/80 bg-white/90 p-5 shadow-carte">
          <h2 className="text-xl font-extrabold text-ink">Créer une saison</h2>
          <form className="mt-4 grid gap-3" onSubmit={createSeason}>
            <label className="grid gap-1 text-sm font-semibold text-ink">
              Numéro
              <input
                required
                type="number"
                min="1"
                value={seasonNumber}
                onChange={(event) => setSeasonNumber(event.target.value)}
                className="min-h-11 rounded-xl border border-violet/20 px-3"
              />
            </label>
            <label className="grid gap-1 text-sm font-semibold text-ink">
              Nom
              <input
                required
                value={seasonName}
                onChange={(event) => setSeasonName(event.target.value)}
                className="min-h-11 rounded-xl border border-violet/20 px-3"
              />
            </label>
            <label className="grid gap-1 text-sm font-semibold text-ink">
              Début
              <input
                required
                type="datetime-local"
                value={seasonStart}
                onChange={(event) => setSeasonStart(event.target.value)}
                className="min-h-11 rounded-xl border border-violet/20 px-3"
              />
            </label>
            <label className="grid gap-1 text-sm font-semibold text-ink">
              Fin (10 semaines après le début)
              <input
                required
                type="datetime-local"
                value={seasonEnd}
                onChange={(event) => setSeasonEnd(event.target.value)}
                className="min-h-11 rounded-xl border border-violet/20 px-3"
              />
            </label>
            <button
              disabled={loading}
              className="min-h-11 rounded-full bg-violet px-5 text-sm font-extrabold text-white disabled:opacity-50"
            >
              Créer la saison
            </button>
          </form>
        </article>

        <article className="rounded-carte border border-white/80 bg-white/90 p-5 shadow-carte">
          <h2 className="text-xl font-extrabold text-ink">Saisons existantes</h2>
          <label className="mt-4 grid gap-1 text-sm font-semibold text-ink">
            Sélectionner une saison
            <select
              value={seasonId}
              onChange={(event) => setSeasonId(event.target.value)}
              className="min-h-11 rounded-xl border border-violet/20 bg-white px-3"
            >
              <option value="">Choisir…</option>
              {seasons.map((season) => (
                <option key={season.id} value={season.id}>
                  Saison {season.number} — {season.name} ({season.status})
                </option>
              ))}
            </select>
          </label>
          {selectedSeason ? (
            <>
              <p className="mt-3 text-xs text-ink-doux">
                {formaterDate(selectedSeason.startsAt)} → {formaterDate(selectedSeason.endsAt)} ·{' '}
                {selectedSeason._count.challenges} défi(s)
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedSeason.status === 'DRAFT' ? (
                  <button
                    type="button"
                    onClick={() => seasonAction('publish')}
                    className="min-h-10 rounded-full bg-violet px-4 text-xs font-bold text-white"
                  >
                    Publier
                  </button>
                ) : null}
                {selectedSeason.status === 'PUBLISHED' ? (
                  <button
                    type="button"
                    onClick={() => seasonAction('activate')}
                    className="min-h-10 rounded-full bg-violet px-4 text-xs font-bold text-white"
                  >
                    Activer
                  </button>
                ) : null}
                {selectedSeason.status === 'ACTIVE' ? (
                  <button
                    type="button"
                    onClick={() => seasonAction('complete')}
                    className="min-h-10 rounded-full border border-rose-200 px-4 text-xs font-bold text-rose-700"
                  >
                    Clôturer
                  </button>
                ) : null}
              </div>
            </>
          ) : (
            <p className="mt-4 text-sm text-ink-doux">Aucune saison sélectionnée.</p>
          )}
        </article>
      </div>

      <article className="mt-7 rounded-carte border border-white/80 bg-white/90 p-5 shadow-carte">
        <h2 className="text-xl font-extrabold text-ink">Créer un défi</h2>
        <form className="mt-4 grid gap-3 md:grid-cols-2" onSubmit={createChallenge}>
          <label className="grid gap-1 text-sm font-semibold text-ink">
            Titre
            <input
              required
              value={challengeTitle}
              onChange={(event) => setChallengeTitle(event.target.value)}
              className="min-h-11 rounded-xl border border-violet/20 px-3"
            />
          </label>
          <label className="grid gap-1 text-sm font-semibold text-ink">
            Type
            <select
              value={challengeType}
              onChange={(event) => {
                const type = event.target.value as Challenge['type'];
                setChallengeType(type);
                setRubric(
                  type === 'INDIVIDUAL'
                    ? '{"successThreshold":70,"victoryThreshold":90}'
                    : '{"criteria":[{"name":"Qualité","weight":100}]}',
                );
              }}
              className="min-h-11 rounded-xl border border-violet/20 bg-white px-3"
            >
              <option value="INDIVIDUAL">Individuel</option>
              <option value="DUO">Duo</option>
              <option value="AI_SURPRISE">Surprise IA</option>
            </select>
          </label>
          <label className="grid gap-1 text-sm font-semibold text-ink">
            Ouverture
            <input
              required
              type="datetime-local"
              value={challengeStart}
              onChange={(event) => setChallengeStart(event.target.value)}
              className="min-h-11 rounded-xl border border-violet/20 px-3"
            />
          </label>
          <label className="grid gap-1 text-sm font-semibold text-ink">
            Clôture
            <input
              required
              type="datetime-local"
              value={challengeEnd}
              onChange={(event) => setChallengeEnd(event.target.value)}
              className="min-h-11 rounded-xl border border-violet/20 px-3"
            />
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-ink">
            <input
              type="checkbox"
              checked={challengeMain}
              onChange={(event) => setChallengeMain(event.target.checked)}
            />
            Défi principal (PCH ×2, +50 XP par partenaire)
          </label>
          <label className="grid gap-1 text-sm font-semibold text-ink md:col-span-2">
            Barème JSON verrouillé à la publication
            <textarea
              rows={4}
              value={rubric}
              onChange={(event) => setRubric(event.target.value)}
              className="rounded-xl border border-violet/20 p-3 font-mono text-xs"
            />
          </label>
          <button
            disabled={!seasonId}
            className="min-h-11 rounded-full bg-violet px-5 text-sm font-extrabold text-white disabled:opacity-50 md:col-span-2"
          >
            Créer le défi
          </button>
        </form>
      </article>

      <div className="mt-7 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <article className="rounded-carte border border-white/80 bg-white/90 p-5 shadow-carte">
          <h2 className="text-xl font-extrabold text-ink">Défis de la saison</h2>
          <div className="mt-4 grid gap-2">
            {challenges.map((challenge) => (
              <button
                key={challenge.id}
                type="button"
                onClick={() => setChallengeId(challenge.id)}
                className={`rounded-xl border p-3 text-left ${challengeId === challenge.id ? 'border-violet bg-tag/70' : 'border-violet/10 bg-white'}`}
              >
                <span className="block text-sm font-bold text-ink">{challenge.title}</span>
                <span className="mt-1 block text-xs text-ink-doux">
                  {challenge.status} · {challenge._count.participations} participation(s)
                  {challenge.isMain ? ' · Principal ×2' : ''}
                </span>
              </button>
            ))}
            {challenges.length === 0 ? (
              <p className="text-sm text-ink-doux">Aucun défi dans cette saison.</p>
            ) : null}
          </div>
          {selectedChallenge ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {selectedChallenge.status === 'DRAFT' ? (
                <button
                  type="button"
                  onClick={() => challengeAction('publish')}
                  className="min-h-10 rounded-full bg-violet px-4 text-xs font-bold text-white"
                >
                  Publier le défi
                </button>
              ) : null}
              {selectedChallenge.status === 'PUBLISHED' &&
              new Date(selectedChallenge.closesAt) <= new Date() ? (
                <button
                  type="button"
                  onClick={() => challengeAction('close')}
                  className="min-h-10 rounded-full border border-violet/20 px-4 text-xs font-bold text-violet"
                >
                  Clôturer le défi
                </button>
              ) : null}
            </div>
          ) : null}
        </article>

        <article className="rounded-carte border border-white/80 bg-white/90 p-5 shadow-carte">
          <h2 className="text-xl font-extrabold text-ink">Réponses et évaluations</h2>
          <div className="mt-4 grid gap-4">
            {participations.map((participation) => (
              <div key={participation.id} className="rounded-xl border border-violet/10 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-extrabold text-ink">
                    {participation.couple.userA.firstName ?? 'Membre'} &{' '}
                    {participation.couple.userB.firstName ?? 'Membre'}
                  </p>
                  <span className="rounded-full bg-tag px-3 py-1 text-xs font-bold text-violet">
                    {participation.status}
                  </span>
                </div>
                <div className="mt-3 grid gap-2">
                  {participation.submissions.map((submission) => (
                    <div key={submission.id} className="rounded-lg bg-surface/70 p-3">
                      <p className="text-xs font-bold text-ink">
                        {submission.user.firstName ?? 'Partenaire'}
                      </p>
                      <p className="mt-1 whitespace-pre-wrap text-sm text-ink-doux">
                        {submission.response.text ?? 'Réponse non textuelle.'}
                      </p>
                      <p className="mt-1 text-[0.7rem] text-ink-doux">
                        {formaterDate(submission.submittedAt)}
                      </p>
                    </div>
                  ))}
                </div>
                {participation.status === 'REGISTERED' || participation.status === 'SUBMITTED' ? (
                  <form
                    className="mt-4 grid gap-3"
                    onSubmit={(event) => void evaluate(event, participation)}
                  >
                    {selectedChallenge?.type === 'INDIVIDUAL' ? (
                      <div className="grid grid-cols-2 gap-3">
                        <label className="grid gap-1 text-xs font-semibold text-ink">
                          Score partenaire A / 100
                          <input
                            name="scoreA"
                            type="number"
                            min="0"
                            max="100"
                            required
                            className="min-h-10 rounded-lg border border-violet/20 px-2"
                          />
                        </label>
                        <label className="grid gap-1 text-xs font-semibold text-ink">
                          Score partenaire B / 100
                          <input
                            name="scoreB"
                            type="number"
                            min="0"
                            max="100"
                            required
                            className="min-h-10 rounded-lg border border-violet/20 px-2"
                          />
                        </label>
                      </div>
                    ) : null}
                    <div className="flex flex-wrap gap-4 text-xs font-semibold text-ink">
                      <label className="flex items-center gap-2">
                        <input name="participationValid" type="checkbox" defaultChecked />{' '}
                        Participation valide
                      </label>
                      <label className="flex items-center gap-2">
                        <input name="objectiveAchieved" type="checkbox" /> Objectif réussi
                      </label>
                      <label className="flex items-center gap-2">
                        <input name="victory" type="checkbox" /> Victoire
                      </label>
                    </div>
                    <button className="min-h-10 rounded-full bg-violet px-4 text-xs font-extrabold text-white">
                      Valider et attribuer les points
                    </button>
                  </form>
                ) : null}
              </div>
            ))}
            {participations.length === 0 ? (
              <p className="text-sm text-ink-doux">
                Sélectionnez un défi pour examiner ses participations.
              </p>
            ) : null}
          </div>
        </article>
      </div>

      <CompetitionOperationsPanel
        seasonId={seasonId}
        active={selectedSeason?.status === 'ACTIVE'}
        accessToken={accessToken}
        onDone={() => {
          void loadSeasons();
          void loadChallenges();
          void loadParticipations();
        }}
      />
    </section>
  );
}
