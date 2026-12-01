import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '../components/ui/Button';
import { ApiError, apiRequest } from '../lib/api';
import { useAuth } from '../auth/useAuth';

type ProfileResponse = {
  id: string;
  firstName: string | null;
  city: string | null;
  birthDate: string | null;
  profile: {
    bio: string | null;
    interests: string[];
    values: string[];
    habits: string[];
    communicationStyle: string | null;
    relationshipExpectations: string[];
  };
};

const INPUT =
  'mt-2 min-h-12 w-full rounded-bouton border border-lavande bg-white px-4 py-3 text-base text-ink outline-none focus:border-violet focus:ring-2 focus:ring-violet/15';

function listeVersTexte(values: string[]) {
  return values.join(', ');
}

function texteVersListe(value: string) {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function ProfileSettingsPage() {
  const { accessToken } = useAuth();
  const [profile, setProfile] = useState<ProfileResponse | null>(null);
  const [firstName, setFirstName] = useState('');
  const [city, setCity] = useState('');
  const [bio, setBio] = useState('');
  const [interests, setInterests] = useState('');
  const [values, setValues] = useState('');
  const [habits, setHabits] = useState('');
  const [communicationStyle, setCommunicationStyle] = useState('');
  const [relationshipExpectations, setRelationshipExpectations] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    let active = true;
    if (!accessToken) return;
    void apiRequest<ProfileResponse>('/profiles/me', {}, accessToken)
      .then((result) => {
        if (!active) return;
        setProfile(result);
        setFirstName(result.firstName ?? '');
        setCity(result.city ?? '');
        setBio(result.profile.bio ?? '');
        setInterests(listeVersTexte(result.profile.interests));
        setValues(listeVersTexte(result.profile.values));
        setHabits(listeVersTexte(result.profile.habits));
        setCommunicationStyle(result.profile.communicationStyle ?? '');
        setRelationshipExpectations(listeVersTexte(result.profile.relationshipExpectations));
      })
      .catch((cause: unknown) => {
        if (active)
          setError(
            cause instanceof ApiError ? cause.message : 'Impossible de charger votre profil.',
          );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [accessToken]);

  const save = async (event: FormEvent) => {
    event.preventDefault();
    if (!accessToken) return;
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const updated = await apiRequest<ProfileResponse>(
        '/profiles/me',
        {
          method: 'PUT',
          body: JSON.stringify({
            firstName,
            city,
            bio,
            interests: texteVersListe(interests),
            values: texteVersListe(values),
            habits: texteVersListe(habits),
            communicationStyle,
            relationshipExpectations: texteVersListe(relationshipExpectations),
          }),
        },
        accessToken,
      );
      setProfile(updated);
      setSuccess('Votre profil a été enregistré.');
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : 'Enregistrement impossible. Réessayez.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-16 text-center text-sm font-semibold text-ink-doux">
        Chargement de votre profil…
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-3xl py-7 sm:py-10">
      <div className="mb-7">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-violet">
          Votre espace personnel
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">Mon profil</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-doux">
          Présentez-vous avec vos propres mots. Vos réponses personnelles ne sont pas affichées
          publiquement par défaut.
        </p>
      </div>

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

      <form onSubmit={save} className="space-y-6">
        <div className="rounded-carte border border-white/80 bg-white/85 p-5 shadow-carte sm:p-7">
          <h2 className="text-lg font-extrabold text-ink">Informations générales</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-ink">
              Prénom ou pseudonyme
              <input
                className={INPUT}
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                maxLength={80}
                required
              />
            </label>
            <label className="text-sm font-semibold text-ink">
              Ville
              <input
                className={INPUT}
                value={city}
                onChange={(event) => setCity(event.target.value)}
                maxLength={100}
                required
              />
            </label>
          </div>
          <label className="mt-4 block text-sm font-semibold text-ink">
            À propos de moi
            <textarea
              className={INPUT}
              rows={4}
              value={bio}
              onChange={(event) => setBio(event.target.value)}
              maxLength={500}
              placeholder="Quelques mots pour vous présenter…"
            />
            <span className="mt-1 block text-right text-xs font-normal text-texte-doux">
              {bio.length}/500
            </span>
          </label>
        </div>

        <div className="rounded-carte border border-white/80 bg-white/85 p-5 shadow-carte sm:p-7">
          <h2 className="text-lg font-extrabold text-ink">Ce qui vous définit</h2>
          <p className="mt-1 text-sm text-ink-doux">Séparez les éléments par des virgules.</p>
          <div className="mt-5 grid gap-4">
            <label className="text-sm font-semibold text-ink">
              Centres d’intérêt
              <input
                className={INPUT}
                value={interests}
                onChange={(event) => setInterests(event.target.value)}
                placeholder="Musique, lecture, sport…"
              />
            </label>
            <label className="text-sm font-semibold text-ink">
              Valeurs importantes
              <input
                className={INPUT}
                value={values}
                onChange={(event) => setValues(event.target.value)}
                placeholder="Respect, honnêteté…"
              />
            </label>
            <label className="text-sm font-semibold text-ink">
              Habitudes
              <input
                className={INPUT}
                value={habits}
                onChange={(event) => setHabits(event.target.value)}
                placeholder="Sport, sorties, voyages…"
              />
            </label>
            <label className="text-sm font-semibold text-ink">
              Style de communication
              <input
                className={INPUT}
                value={communicationStyle}
                onChange={(event) => setCommunicationStyle(event.target.value)}
                maxLength={120}
                placeholder="Comment aimez-vous communiquer ?"
              />
            </label>
            <label className="text-sm font-semibold text-ink">
              Attentes relationnelles
              <textarea
                className={INPUT}
                rows={3}
                value={relationshipExpectations}
                onChange={(event) => setRelationshipExpectations(event.target.value)}
                placeholder="Ce que vous recherchez dans une relation…"
              />
            </label>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button type="submit" loading={saving} disabled={!profile || saving}>
            Enregistrer mon profil
          </Button>
        </div>
      </form>
    </section>
  );
}
