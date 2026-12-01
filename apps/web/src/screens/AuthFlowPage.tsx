import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Button } from '../components/ui/Button';
import { ButtonLink } from '../components/ui/ButtonLink';
import { Icon } from '../components/ui/Icon';
import { Logo } from '../components/Logo';
import { useAuth, type AuthUser } from '../auth/AuthContext';
import { apiRequest, ApiError } from '../lib/api';

type HashStep = 'inscription' | 'connexion' | 'verification' | 'onboarding';

type OtpVerification = {
  registrationRequired: boolean;
  registrationToken?: string;
  authenticated?: boolean;
  accountStatus?: string;
  accessToken?: string;
  user?: {
    id: string;
    phone: string;
    firstName: string | null;
    role: string;
    status: string;
  };
};

type SessionResponse = {
  accessToken: string;
  user: {
    id: string;
    phone: string;
    firstName: string | null;
    role: string;
    status: string;
  };
};

function messageErreur(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  return 'Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.';
}

function useHashStep(): HashStep {
  const lire = (): HashStep => {
    const value = window.location.hash.replace(/^#/, '');
    return ['connexion', 'verification', 'onboarding'].includes(value)
      ? (value as HashStep)
      : 'inscription';
  };
  const [step, setStep] = useState<HashStep>(lire);

  useEffect(() => {
    const update = () => setStep(lire());
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

  return step;
}

function dateLimiteMajeur(): string {
  const date = new Date();
  date.setFullYear(date.getFullYear() - 18);
  return date.toISOString().slice(0, 10);
}

const CHAMP =
  'mt-2 min-h-13 w-full rounded-bouton border border-lavande bg-white px-4 py-3 text-base text-ink shadow-sm outline-none transition focus:border-violet focus:ring-2 focus:ring-violet/15 placeholder:text-texte-doux';

export function AuthFlowPage() {
  const step = useHashStep();
  const { user, setSession } = useAuth();
  const [phone, setPhone] = useState(() => sessionStorage.getItem('bdl_phone') ?? '');
  const [code, setCode] = useState('');
  const [registrationToken, setRegistrationToken] = useState(
    () => sessionStorage.getItem('bdl_registration_ticket') ?? '',
  );
  const [firstName, setFirstName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [city, setCity] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const dateMax = useMemo(() => dateLimiteMajeur(), []);

  useEffect(() => {
    if (user) {
      window.location.hash = '#accueil';
    } else if (step === 'verification' && !phone) {
      window.location.hash = '#inscription';
    } else if (step === 'onboarding' && !registrationToken) {
      window.location.hash = '#inscription';
    }
  }, [phone, registrationToken, step, user]);

  const aller = (hash: string) => {
    setError('');
    window.location.hash = hash;
  };

  const demanderCode = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await apiRequest('/auth/otp/request', {
        method: 'POST',
        body: JSON.stringify({ phone }),
      });
      sessionStorage.setItem('bdl_phone', phone);
      aller('#verification');
    } catch (cause) {
      setError(messageErreur(cause));
    } finally {
      setLoading(false);
    }
  };

  const verifierCode = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      const result = await apiRequest<OtpVerification>('/auth/otp/verify', {
        method: 'POST',
        body: JSON.stringify({ phone, code }),
      });

      if (result.registrationRequired && result.registrationToken) {
        sessionStorage.setItem('bdl_registration_ticket', result.registrationToken);
        setRegistrationToken(result.registrationToken);
        aller('#onboarding');
      } else if (result.authenticated && result.accessToken && result.user) {
        const profile = await apiRequest<AuthUser>('/auth/me', {}, result.accessToken).catch(
          () => result.user as AuthUser,
        );
        setSession({ accessToken: result.accessToken, user: profile });
        sessionStorage.removeItem('bdl_phone');
        sessionStorage.removeItem('bdl_registration_ticket');
        aller('#accueil');
      } else {
        const statut = result.accountStatus ?? 'indisponible';
        setError(
          `Votre compte a le statut « ${statut} ». Contactez le support pour obtenir de l'aide.`,
        );
      }
    } catch (cause) {
      setError(messageErreur(cause));
    } finally {
      setLoading(false);
    }
  };

  const terminerInscription = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      const session = await apiRequest<SessionResponse>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          registrationToken,
          firstName,
          birthDate,
          city,
          termsAccepted,
          privacyAccepted,
        }),
      });
      const profile = await apiRequest<AuthUser>('/auth/me', {}, session.accessToken).catch(
        () => session.user as AuthUser,
      );
      setSession({ accessToken: session.accessToken, user: profile });
      sessionStorage.removeItem('bdl_phone');
      sessionStorage.removeItem('bdl_registration_ticket');
      aller('#accueil');
    } catch (cause) {
      setError(messageErreur(cause));
    } finally {
      setLoading(false);
    }
  };

  const titre =
    step === 'verification'
      ? 'Vérifiez votre numéro'
      : step === 'onboarding'
        ? 'Faisons connaissance'
        : step === 'connexion'
          ? 'Bon retour parmi nous'
          : 'Rejoignez l’aventure';

  const description =
    step === 'verification'
      ? `Saisissez le code à 6 chiffres envoyé au ${phone}.`
      : step === 'onboarding'
        ? 'Quelques informations pour créer votre espace en toute sécurité.'
        : 'Votre numéro de téléphone vous permet de créer un compte ou de vous connecter.';

  return (
    <main
      className="relative flex min-h-dvh items-center justify-center overflow-hidden px-4 py-8 sm:px-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-16 size-72 rounded-full bg-magenta/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 size-80 rounded-full bg-violet-halo/20 blur-3xl"
      />

      <section
        className="relative w-full max-w-lg rounded-cadre border border-white/80 bg-white/85 p-6 shadow-doux backdrop-blur-xl sm:p-9"
      >
        <div className="flex flex-col items-center text-center">
          <a href="#accueil" aria-label="Retour à l'accueil">
            <Logo className="h-16 w-auto" />
          </a>
          <span className="mt-5 text-xs font-extrabold uppercase tracking-[0.24em] text-violet">
            Blind Date Live
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {titre}
          </h1>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-doux">{description}</p>
        </div>

        {error ? (
          <div
            role="alert"
            className="mt-6 rounded-carte border border-erreur/20 bg-erreur-doux px-4 py-3 text-sm font-semibold text-erreur"
          >
            {error}
          </div>
        ) : null}

        {step === 'verification' ? (
          <form onSubmit={verifierCode} className="mt-7 space-y-5">
            <div>
              <label htmlFor="otp-code" className="text-sm font-bold text-ink">
                Code de vérification
              </label>
              <input
                id="otp-code"
                className={`${CHAMP} text-center text-2xl font-extrabold tracking-[0.45em]`}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                minLength={6}
                maxLength={6}
                placeholder="000000"
                value={code}
                onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
                required
              />
            </div>
            <Button type="submit" fullWidth loading={loading} disabled={code.length !== 6}>
              Vérifier mon numéro
            </Button>
            <div className="flex flex-col items-center gap-3 text-sm">
              <button
                type="button"
                onClick={() => aller('#inscription')}
                className="font-semibold text-violet underline-offset-4 hover:underline"
              >
                Changer de numéro
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  setCode('');
                  setLoading(true);
                  void apiRequest('/auth/otp/request', {
                    method: 'POST',
                    body: JSON.stringify({ phone }),
                  })
                    .catch((cause: unknown) => setError(messageErreur(cause)))
                    .finally(() => setLoading(false));
                }}
                className="font-semibold text-ink-doux underline-offset-4 hover:underline disabled:opacity-50"
              >
                Renvoyer un code
              </button>
            </div>
          </form>
        ) : step === 'onboarding' ? (
          <form onSubmit={terminerInscription} className="mt-7 space-y-4">
            <div>
              <label htmlFor="first-name" className="text-sm font-bold text-ink">
                Prénom ou pseudonyme
              </label>
              <input
                id="first-name"
                className={CHAMP}
                autoComplete="given-name"
                minLength={2}
                maxLength={80}
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="birth-date" className="text-sm font-bold text-ink">
                Date de naissance
              </label>
              <input
                id="birth-date"
                className={CHAMP}
                type="date"
                autoComplete="bday"
                max={dateMax}
                value={birthDate}
                onChange={(event) => setBirthDate(event.target.value)}
                required
              />
              <p className="mt-1 text-xs text-texte-doux">
                La plateforme est réservée aux personnes majeures.
              </p>
            </div>
            <div>
              <label htmlFor="city" className="text-sm font-bold text-ink">
                Ville de résidence
              </label>
              <input
                id="city"
                className={CHAMP}
                autoComplete="address-level2"
                minLength={2}
                maxLength={100}
                placeholder="Ex. Yaoundé"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                required
              />
            </div>

            <label
              className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-doux"
            >
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(event) => setTermsAccepted(event.target.checked)}
                className="mt-1 size-4 accent-violet"
                required
              />
              <span>J’accepte les conditions générales d’utilisation.</span>
            </label>
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-doux">
              <input
                type="checkbox"
                checked={privacyAccepted}
                onChange={(event) => setPrivacyAccepted(event.target.checked)}
                className="mt-1 size-4 accent-violet"
                required
              />
              <span>
                J’accepte la politique de confidentialité et le traitement de mes données.
              </span>
            </label>

            <Button
              type="submit"
              fullWidth
              loading={loading}
              disabled={
                !firstName.trim() ||
                !birthDate ||
                !city.trim() ||
                !termsAccepted ||
                !privacyAccepted
              }
              iconRight={<Icon name="fleche" size={18} />}
            >
              Créer mon compte
            </Button>
          </form>
        ) : (
          <form onSubmit={demanderCode} className="mt-7 space-y-5">
            <div>
              <label htmlFor="phone-number" className="text-sm font-bold text-ink">
                Numéro de téléphone
              </label>
              <input
                id="phone-number"
                className={CHAMP}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+237 6XX XXX XXX"
                pattern="\+[1-9][0-9]{7,14}"
                title="Saisissez votre numéro avec l’indicatif international, par exemple +237."
                value={phone}
                onChange={(event) => setPhone(event.target.value.replace(/[\s()-]/g, ''))}
                required
              />
              <p className="mt-2 text-xs leading-relaxed text-texte-doux">
                Saisissez votre numéro au format international. Un code à usage unique vous sera
                demandé.
              </p>
            </div>
            <Button
              type="submit"
              fullWidth
              loading={loading}
              disabled={!/^\+[1-9]\d{7,14}$/.test(phone)}
              iconRight={<Icon name="fleche" size={18} />}
            >
              Continuer
            </Button>
            <p className="text-center text-xs leading-relaxed text-texte-doux">
              En continuant, vous confirmez utiliser un numéro qui vous appartient.
            </p>
          </form>
        )}

        <div className="mt-7 border-t border-lavande/70 pt-5 text-center text-sm text-ink-doux">
          {step === 'connexion' ? (
            <>
              Nouveau sur Blind Date Live ?{' '}
              <a href="#inscription" className="font-extrabold text-violet hover:underline">
                Créer un compte
              </a>
            </>
          ) : step === 'inscription' ? (
            <>
              Déjà membre ?{' '}
              <a href="#connexion" className="font-extrabold text-violet hover:underline">
                Se connecter
              </a>
            </>
          ) : (
            <ButtonLink href="#accueil" variant="outline" compact>
              Retour à l’accueil
            </ButtonLink>
          )}
        </div>
      </section>
    </main>
  );
}
