import { useCallback, useEffect, useMemo, useState } from 'react';
import { Button } from '../components/ui/Button';
import { ApiError, apiRequest } from '../lib/api';
import { useAuth } from '../auth/useAuth';

type Question = {
  id: string;
  category: string;
  label: string;
  type: 'TEXT' | 'SINGLE_CHOICE' | 'MULTIPLE_CHOICE' | 'BOOLEAN' | 'SCALE';
  required: boolean;
  options?: Array<{ label: string; value: string }>;
  min?: number;
  max?: number;
  visibleWhen?: { questionId: string; equals: string | number | boolean };
};

type MatchProposal = {
  id: string;
  compatibilityScore: number;
  createdAt: string;
  myDecision: 'ACCEPTED' | 'WAITING';
};

type ActiveCouple = {
  id: string;
  formedAt: string;
  compatibilityScore: number;
  partner: { id: string; firstName: string | null; city: string | null };
};

type Questionnaire = {
  id: string;
  version: number;
  title: string;
  description: string | null;
  sections: Array<{ id: string; title: string; description?: string; questions: Question[] }>;
  answers: Record<string, unknown>;
  completedAt: string | null;
};

function isVisible(question: Question, answers: Record<string, unknown>) {
  if (!question.visibleWhen) return true;
  return (
    JSON.stringify(answers[question.visibleWhen.questionId]) ===
    JSON.stringify(question.visibleWhen.equals)
  );
}

function visibles(questionnaire: Questionnaire, answers: Record<string, unknown>) {
  return questionnaire.sections.flatMap((section) =>
    section.questions.filter((question) => isVisible(question, answers)),
  );
}

function ChampQuestion({
  question,
  value,
  onChange,
  disabled,
}: {
  question: Question;
  value: unknown;
  onChange: (value: unknown) => void;
  disabled: boolean;
}) {
  if (question.type === 'TEXT') {
    return (
      <textarea
        className="mt-3 min-h-24 w-full rounded-bouton border border-lavande bg-white px-4 py-3 text-sm text-ink outline-none focus:border-violet focus:ring-2 focus:ring-violet/15"
        value={typeof value === 'string' ? value : ''}
        onChange={(event) => onChange(event.target.value)}
        maxLength={1000}
        required={question.required}
        disabled={disabled}
      />
    );
  }

  if (question.type === 'SINGLE_CHOICE' || question.type === 'BOOLEAN') {
    const options =
      question.type === 'BOOLEAN'
        ? [
            { label: 'Oui', value: 'true' },
            { label: 'Non', value: 'false' },
          ]
        : (question.options ?? []);
    return (
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex min-h-12 cursor-pointer items-center gap-3 rounded-bouton border border-lavande bg-white px-4 py-3 text-sm text-ink"
          >
            <input
              type="radio"
              name={question.id}
              value={option.value}
              checked={
                question.type === 'BOOLEAN'
                  ? value === (option.value === 'true')
                  : value === option.value
              }
              onChange={() =>
                onChange(question.type === 'BOOLEAN' ? option.value === 'true' : option.value)
              }
              disabled={disabled}
              required={question.required}
              className="size-4 accent-violet"
            />
            {option.label}
          </label>
        ))}
      </div>
    );
  }

  if (question.type === 'MULTIPLE_CHOICE') {
    const selected = Array.isArray(value) ? value : [];
    return (
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {(question.options ?? []).map((option) => (
          <label
            key={option.value}
            className="flex min-h-12 cursor-pointer items-center gap-3 rounded-bouton border border-lavande bg-white px-4 py-3 text-sm text-ink"
          >
            <input
              type="checkbox"
              checked={selected.includes(option.value)}
              onChange={(event) =>
                onChange(
                  event.target.checked
                    ? [...selected, option.value]
                    : selected.filter((item) => item !== option.value),
                )
              }
              disabled={disabled}
              className="size-4 accent-violet"
            />
            {option.label}
          </label>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-3 rounded-bouton border border-lavande bg-white px-4 py-4">
      <input
        type="range"
        min={question.min ?? 0}
        max={question.max ?? 10}
        step={1}
        value={typeof value === 'number' ? value : (question.min ?? 0)}
        onChange={(event) => onChange(Number(event.target.value))}
        disabled={disabled}
        className="w-full accent-violet"
      />
      <div className="mt-2 flex justify-between text-xs text-ink-doux">
        <span>{question.min ?? 0}</span>
        <strong className="text-violet">
          {typeof value === 'number' ? value : (question.min ?? 0)}
        </strong>
        <span>{question.max ?? 10}</span>
      </div>
    </div>
  );
}

export function QuestionnairePage() {
  const { accessToken } = useAuth();
  const [questionnaire, setQuestionnaire] = useState<Questionnaire | null>(null);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [proposals, setProposals] = useState<MatchProposal[]>([]);
  const [couple, setCouple] = useState<ActiveCouple | null>(null);
  const [matchError, setMatchError] = useState('');
  const [decisionBusy, setDecisionBusy] = useState(false);

  useEffect(() => {
    let active = true;
    if (!accessToken) return;
    void apiRequest<Questionnaire>('/matching/questionnaire/current', {}, accessToken)
      .then((result) => {
        if (!active) return;
        setQuestionnaire(result);
        setAnswers(result.answers ?? {});
      })
      .catch((cause: unknown) => {
        if (!active) return;
        setError(
          cause instanceof ApiError && cause.status === 404
            ? 'Le questionnaire de compatibilité sera bientôt disponible.'
            : cause instanceof ApiError
              ? cause.message
              : 'Impossible de charger le questionnaire.',
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [accessToken]);

  const loadMatches = useCallback(async () => {
    if (!accessToken) return;
    try {
      const [nextProposals, nextCouple] = await Promise.all([
        apiRequest<MatchProposal[]>('/matching/proposals', {}, accessToken),
        apiRequest<ActiveCouple | null>('/couples/me', {}, accessToken),
      ]);
      setProposals(nextProposals);
      setCouple(nextCouple);
      setMatchError('');
    } catch (cause) {
      setMatchError(
        cause instanceof ApiError ? cause.message : 'Impossible de charger vos propositions.',
      );
    }
  }, [accessToken]);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadMatches(), 0);
    return () => window.clearTimeout(timer);
  }, [loadMatches]);

  const decideProposal = async (proposalId: string, decision: 'accept' | 'reject') => {
    if (!accessToken) return;
    setDecisionBusy(true);
    setMatchError('');
    try {
      const result = await apiRequest<{ status: string; coupleFormed?: boolean }>(
        `/matching/proposals/${proposalId}/${decision}`,
        { method: 'POST' },
        accessToken,
      );
      if (decision === 'reject') {
        setSuccess('Proposition refusée. Aucune pénalité ne vous est appliquée.');
      } else if (result.coupleFormed) {
        setSuccess('Votre accord est réciproque. Votre couple est maintenant formé.');
      } else {
        setSuccess('Votre accord est enregistré. Nous attendons la réponse de l’autre personne.');
      }
      await loadMatches();
    } catch (cause) {
      setMatchError(
        cause instanceof ApiError ? cause.message : 'Votre décision n’a pas pu être enregistrée.',
      );
    } finally {
      setDecisionBusy(false);
    }
  };

  const questions = useMemo(
    () => (questionnaire ? visibles(questionnaire, answers) : []),
    [questionnaire, answers],
  );

  const updateAnswer = (id: string, value: unknown) => {
    setAnswers((current) => ({ ...current, [id]: value }));
    setError('');
    setSuccess('');
  };

  const save = async (complete: boolean) => {
    if (!accessToken || !questionnaire) return;
    setSaving(true);
    setError('');
    setSuccess('');
    const visibleIds = new Set(questions.map((question) => question.id));
    const visibleAnswers = Object.fromEntries(
      Object.entries(answers).filter(([id]) => visibleIds.has(id)),
    );
    try {
      const result = await apiRequest<{ completedAt: string | null; complete: boolean }>(
        '/matching/questionnaire/current/answers',
        {
          method: 'PUT',
          body: JSON.stringify({ answers: visibleAnswers, complete }),
        },
        accessToken,
      );
      setQuestionnaire((current) =>
        current
          ? { ...current, answers: visibleAnswers, completedAt: result.completedAt }
          : current,
      );
      setAnswers(visibleAnswers);
      setSuccess(
        complete
          ? 'Vos réponses ont été validées. Elles restent privées.'
          : 'Votre progression a été enregistrée.',
      );
      if (complete) await loadMatches();
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : 'Enregistrement impossible. Réessayez.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-16 text-center text-sm font-semibold text-ink-doux">
        Chargement du questionnaire…
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-3xl py-7 sm:py-10">
      <div className="mb-7">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-violet">
          Mieux vous connaître
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">
          {questionnaire?.title ?? 'Votre compatibilité'}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-doux">
          {questionnaire?.description ??
            'Vos réponses sont confidentielles et servent uniquement à préparer des propositions compatibles.'}
        </p>
        {questionnaire ? (
          <p className="mt-2 text-xs font-semibold text-texte-doux">
            Questionnaire version {questionnaire.version}
          </p>
        ) : null}
      </div>

      {matchError ? (
        <p
          role="alert"
          className="mb-5 rounded-carte bg-erreur-doux px-4 py-3 text-sm font-semibold text-erreur"
        >
          {matchError}
        </p>
      ) : null}

      {questionnaire?.completedAt ? (
        <div className="mb-4 flex justify-end">
          <Button variant="outline" compact onClick={() => void loadMatches()}>
            Actualiser les propositions
          </Button>
        </div>
      ) : null}

      {couple ? (
        <div className="mb-6 rounded-carte border border-violet/15 bg-gradient-to-r from-violet/10 to-magenta/10 p-5 shadow-carte sm:p-7">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-violet">
            Votre couple est formé
          </p>
          <h2 className="mt-2 text-xl font-extrabold text-ink">
            {couple.partner.firstName ?? 'Votre partenaire'}
          </h2>
          <p className="mt-1 text-sm text-ink-doux">
            {couple.partner.city ?? 'Ville non renseignée'} · Compatibilité{' '}
            {couple.compatibilityScore} %
          </p>
        </div>
      ) : null}

      {proposals.map((proposal) => (
        <div
          key={proposal.id}
          className="mb-6 rounded-carte border border-violet/15 bg-white/90 p-5 shadow-carte sm:p-7"
        >
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-violet">
            Proposition de matching
          </p>
          <h2 className="mt-2 text-xl font-extrabold text-ink">
            Compatibilité : {proposal.compatibilityScore} %
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-doux">
            L’identité et les informations personnelles de l’autre membre seront révélées uniquement
            après votre accord mutuel.
          </p>
          {proposal.myDecision === 'ACCEPTED' ? (
            <p className="mt-4 rounded-bouton bg-violet/10 px-4 py-3 text-sm font-semibold text-violet">
              Votre accord est enregistré. En attente de la réponse de l’autre personne.
            </p>
          ) : (
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={() => void decideProposal(proposal.id, 'accept')}
                loading={decisionBusy}
                disabled={decisionBusy}
              >
                Accepter la proposition
              </Button>
              <Button
                variant="outline"
                onClick={() => void decideProposal(proposal.id, 'reject')}
                loading={decisionBusy}
                disabled={decisionBusy}
              >
                Refuser sans pénalité
              </Button>
            </div>
          )}
        </div>
      ))}

      {!couple && proposals.length === 0 && questionnaire?.completedAt ? (
        <p className="mb-6 rounded-carte border border-lavande bg-white/80 px-4 py-3 text-sm text-ink-doux">
          Aucune proposition n’est disponible pour le moment. Votre questionnaire reste pris en
          compte.
        </p>
      ) : null}

      {error ? (
        <p
          role="alert"
          className="mb-5 rounded-carte bg-erreur-doux px-4 py-3 text-sm font-semibold text-erreur"
        >
          {error}
        </p>
      ) : null}
      {success ? (
        <p
          role="status"
          className="mb-5 rounded-carte bg-verifie/10 px-4 py-3 text-sm font-semibold text-verifie"
        >
          {success}
        </p>
      ) : null}

      {!questionnaire ? (
        <div className="rounded-carte border border-white/80 bg-white/85 p-7 text-center shadow-carte">
          <h2 className="text-lg font-extrabold text-ink">Questionnaire en préparation</h2>
          <p className="mt-2 text-sm text-ink-doux">
            Votre espace est prêt. Les questions seront activées dès la publication de la première
            version officielle.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-5">
            {questionnaire.sections.map((section) => {
              const sectionQuestions = section.questions.filter((question) =>
                isVisible(question, answers),
              );
              if (sectionQuestions.length === 0) return null;
              return (
                <section
                  key={section.id}
                  className="rounded-carte border border-white/80 bg-white/85 p-5 shadow-carte sm:p-7"
                >
                  <h2 className="text-lg font-extrabold text-ink">{section.title}</h2>
                  {section.description ? (
                    <p className="mt-1 text-sm text-ink-doux">{section.description}</p>
                  ) : null}
                  <div className="mt-5 space-y-6">
                    {sectionQuestions.map((question) => (
                      <fieldset key={question.id} disabled={Boolean(questionnaire.completedAt)}>
                        <legend className="text-sm font-bold leading-relaxed text-ink">
                          {question.label}
                          {question.required ? <span className="ml-1 text-erreur">*</span> : null}
                        </legend>
                        <ChampQuestion
                          question={question}
                          value={answers[question.id]}
                          onChange={(value) => updateAnswer(question.id, value)}
                          disabled={Boolean(questionnaire.completedAt)}
                        />
                      </fieldset>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
          {questionnaire.completedAt ? (
            <p className="mt-5 rounded-carte bg-verifie/10 px-4 py-3 text-sm font-semibold text-verifie">
              Questionnaire validé. Vos réponses restent confidentielles.
            </p>
          ) : (
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button
                variant="outline"
                onClick={() => void save(false)}
                loading={saving}
                disabled={saving}
              >
                Enregistrer plus tard
              </Button>
              <Button
                onClick={() => void save(true)}
                loading={saving}
                disabled={saving || questions.length === 0}
              >
                Valider mes réponses
              </Button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
