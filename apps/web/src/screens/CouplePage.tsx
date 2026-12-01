import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../auth/useAuth';
import { ApiError, apiRequest } from '../lib/api';

type Couple = {
  id: string;
  compatibilityScore: number;
  partner: { id: string; firstName: string | null; city: string | null };
};
type Message = {
  id: string;
  senderId: string;
  content: string;
  createdAt: string;
  readAt: string | null;
};
type Conversation = { messages: Message[] };
const INPUT =
  'min-h-12 w-full rounded-bouton border border-lavande bg-white px-4 py-3 text-sm text-ink outline-none focus:border-violet focus:ring-2 focus:ring-violet/15';

export function CouplePage() {
  const { accessToken, user } = useAuth();
  const [couple, setCouple] = useState<Couple | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [busy, setBusy] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [reportOpen, setReportOpen] = useState(false);
  const [reportCategory, setReportCategory] = useState('HARASSMENT');
  const [reportDescription, setReportDescription] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    if (!accessToken) return;
    try {
      const activeCouple = await apiRequest<Couple | null>('/couples/me', {}, accessToken);
      setCouple(activeCouple);
      if (activeCouple) {
        const conversation = await apiRequest<Conversation>(
          '/couples/me/messages',
          {},
          accessToken,
        );
        setMessages(conversation.messages);
        setBlocked(false);
      } else {
        setMessages([]);
        setBlocked(false);
      }
      setError('');
    } catch (cause) {
      if (cause instanceof ApiError && cause.status === 403) setBlocked(true);
      setError(
        cause instanceof ApiError ? cause.message : 'Impossible de charger votre espace couple.',
      );
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    const interval = window.setInterval(() => void load(), 5000);
    return () => {
      window.clearTimeout(timer);
      window.clearInterval(interval);
    };
  }, [load]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (!accessToken || !content.trim()) return;
    setSending(true);
    setError('');
    try {
      await apiRequest(
        '/couples/me/messages',
        {
          method: 'POST',
          body: JSON.stringify({ content: content.trim() }),
        },
        accessToken,
      );
      setContent('');
      await load();
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : 'Votre message n’a pas pu être envoyé.');
    } finally {
      setSending(false);
    }
  };

  const blockPartner = async () => {
    if (!accessToken || !couple) return;
    if (!window.confirm('Bloquer cette personne ? La conversation sera suspendue.')) return;
    setBusy(true);
    try {
      await apiRequest(
        '/safety/blocks',
        {
          method: 'POST',
          body: JSON.stringify({
            userId: couple.partner.id,
            reason: 'Blocage depuis l’espace couple',
          }),
        },
        accessToken,
      );
      setBlocked(true);
      setNotice('Cette personne est bloquée. La messagerie est maintenant suspendue.');
      await load();
    } catch (cause) {
      setError(
        cause instanceof ApiError ? cause.message : 'Le blocage n’a pas pu être enregistré.',
      );
    } finally {
      setBusy(false);
    }
  };

  const dissolve = async () => {
    if (!accessToken || !window.confirm('Confirmer la dissolution définitive de votre couple ?'))
      return;
    setBusy(true);
    try {
      await apiRequest(
        '/couples/me/dissolve',
        {
          method: 'POST',
          body: JSON.stringify({ confirm: true }),
        },
        accessToken,
      );
      setNotice('Votre couple a été dissous. Votre historique est conservé.');
      await load();
    } catch (cause) {
      setError(
        cause instanceof ApiError ? cause.message : 'La dissolution n’a pas pu être effectuée.',
      );
    } finally {
      setBusy(false);
    }
  };

  const report = async (event: FormEvent) => {
    event.preventDefault();
    if (!accessToken || !couple) return;
    setBusy(true);
    setError('');
    try {
      await apiRequest(
        '/safety/reports',
        {
          method: 'POST',
          body: JSON.stringify({
            userId: couple.partner.id,
            category: reportCategory,
            description: reportDescription,
          }),
        },
        accessToken,
      );
      setReportOpen(false);
      setReportDescription('');
      setNotice('Votre signalement a été transmis à l’équipe de modération.');
    } catch (cause) {
      setError(
        cause instanceof ApiError ? cause.message : 'Le signalement n’a pas pu être transmis.',
      );
    } finally {
      setBusy(false);
    }
  };

  if (loading)
    return (
      <div className="py-16 text-center text-sm font-semibold text-ink-doux">
        Chargement de votre espace couple…
      </div>
    );

  return (
    <section className="mx-auto max-w-4xl py-7 sm:py-10">
      <div className="mb-7">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-violet">
          Votre espace privé
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">Mon couple</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-doux">
          Un espace réservé aux deux membres, accessible après acceptation mutuelle.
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
      {notice ? (
        <p
          role="status"
          className="mb-5 rounded-carte bg-verifie/10 px-4 py-3 text-sm font-semibold text-verifie"
        >
          {notice}
        </p>
      ) : null}

      {!couple ? (
        <div className="rounded-carte border border-lavande bg-white/85 p-7 text-center shadow-carte">
          <h2 className="text-lg font-extrabold text-ink">Aucun couple actif</h2>
          <p className="mt-2 text-sm text-ink-doux">
            Votre espace couple sera disponible après une proposition de matching acceptée par les
            deux membres.
          </p>
        </div>
      ) : (
        <>
          <div className="mb-5 rounded-carte border border-violet/15 bg-gradient-to-r from-violet/10 to-magenta/10 p-5 shadow-carte sm:flex sm:items-center sm:justify-between sm:p-7">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-violet">
                Votre partenaire
              </p>
              <h2 className="mt-2 text-xl font-extrabold text-ink">
                {couple.partner.firstName ?? 'Membre Blind Date Live'}
              </h2>
              <p className="mt-1 text-sm text-ink-doux">
                {couple.partner.city ?? 'Ville non renseignée'} · Compatibilité{' '}
                {couple.compatibilityScore} %
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 sm:mt-0">
              <Button
                variant="outline"
                onClick={() => setReportOpen((open) => !open)}
                disabled={busy}
              >
                Signaler
              </Button>
              <Button variant="outline" onClick={() => void blockPartner()} disabled={busy}>
                Bloquer
              </Button>
              <Button variant="outline" onClick={() => void dissolve()} disabled={busy}>
                Dissoudre le couple
              </Button>
            </div>
          </div>

          {reportOpen ? (
            <form
              onSubmit={report}
              className="mb-5 rounded-carte border border-erreur/20 bg-white p-5 shadow-carte"
            >
              <h3 className="font-extrabold text-ink">Signaler un comportement</h3>
              <label className="mt-4 block text-sm font-semibold text-ink">
                Motif
                <select
                  className={INPUT + ' mt-2'}
                  value={reportCategory}
                  onChange={(event) => setReportCategory(event.target.value)}
                >
                  <option value="HARASSMENT">Harcèlement</option>
                  <option value="FAKE_PROFILE">Faux profil</option>
                  <option value="INAPPROPRIATE_CONTENT">Contenu inapproprié</option>
                  <option value="SCAM">Arnaque</option>
                  <option value="OTHER">Autre</option>
                </select>
              </label>
              <label className="mt-4 block text-sm font-semibold text-ink">
                Description
                <textarea
                  className={INPUT + ' mt-2'}
                  rows={4}
                  minLength={10}
                  maxLength={1500}
                  value={reportDescription}
                  onChange={(event) => setReportDescription(event.target.value)}
                  required
                />
              </label>
              <div className="mt-4 flex gap-3">
                <Button type="submit" loading={busy} disabled={busy}>
                  Envoyer le signalement
                </Button>
                <Button type="button" variant="outline" onClick={() => setReportOpen(false)}>
                  Annuler
                </Button>
              </div>
            </form>
          ) : null}

          <div className="overflow-hidden rounded-carte border border-lavande bg-white shadow-carte">
            <div className="border-b border-lavande px-5 py-4">
              <h3 className="font-extrabold text-ink">Votre conversation</h3>
              <p className="mt-1 text-xs text-ink-doux">
                Les messages sont privés entre les deux membres du couple.
              </p>
            </div>
            <div className="max-h-[55vh] min-h-64 space-y-3 overflow-y-auto bg-fond-doux/60 p-4 sm:p-6">
              {messages.length === 0 ? (
                <p className="py-12 text-center text-sm text-ink-doux">
                  Commencez votre conversation par un petit bonjour.
                </p>
              ) : (
                messages.map((message) => {
                  const own = message.senderId === user?.id;
                  return (
                    <div
                      key={message.id}
                      className={own ? 'flex justify-end' : 'flex justify-start'}
                    >
                      <div
                        className={
                          own
                            ? 'max-w-[85%] rounded-2xl rounded-br-sm bg-violet px-4 py-3 text-white sm:max-w-[70%]'
                            : 'max-w-[85%] rounded-2xl rounded-bl-sm border border-lavande bg-white px-4 py-3 text-ink sm:max-w-[70%]'
                        }
                      >
                        <p className="whitespace-pre-wrap break-words text-sm">{message.content}</p>
                        <div
                          className={
                            own
                              ? 'mt-2 text-right text-[10px] text-white/70'
                              : 'mt-2 text-right text-[10px] text-texte-doux'
                          }
                        >
                          {new Date(message.createdAt).toLocaleTimeString('fr-FR', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                          {own && message.readAt ? ' · Lu' : ''}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={bottomRef} />
            </div>
            {blocked ? (
              <p className="border-t border-lavande bg-fond-doux px-4 py-4 text-center text-sm font-semibold text-ink-doux">
                Cette conversation est suspendue à la suite d’un blocage.
              </p>
            ) : (
              <form
                onSubmit={send}
                className="flex gap-2 border-t border-lavande bg-white p-3 sm:p-4"
              >
                <input
                  className={INPUT}
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  placeholder="Écrire un message…"
                  maxLength={5000}
                  aria-label="Votre message"
                />
                <Button type="submit" loading={sending} disabled={sending || !content.trim()}>
                  Envoyer
                </Button>
              </form>
            )}
          </div>
        </>
      )}
    </section>
  );
}
