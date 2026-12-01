import { useCallback, useEffect, useState } from 'react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../auth/useAuth';
import { ApiError, apiRequest } from '../lib/api';

type NotificationItem = {
  id: string;
  type: string;
  title: string;
  body: string;
  readAt: string | null;
  createdAt: string;
};
type NotificationResponse = {
  notifications: NotificationItem[];
  unreadCount: number;
};

export function NotificationsPage() {
  const { accessToken } = useAuth();
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!accessToken) return;
    try {
      const result = await apiRequest<NotificationResponse>('/notifications', {}, accessToken);
      setItems(result.notifications);
      setUnreadCount(result.unreadCount);
      setError('');
    } catch (cause) {
      setError(
        cause instanceof ApiError ? cause.message : 'Impossible de charger les notifications.',
      );
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  const markRead = async (id: string) => {
    if (!accessToken) return;
    await apiRequest(`/notifications/${id}/read`, { method: 'PATCH' }, accessToken);
    await load();
  };

  const markAllRead = async () => {
    if (!accessToken) return;
    await apiRequest('/notifications/read-all', { method: 'PATCH' }, accessToken);
    await load();
  };

  if (loading)
    return (
      <div className="py-16 text-center text-sm font-semibold text-ink-doux">
        Chargement des notifications…
      </div>
    );

  return (
    <section className="mx-auto max-w-3xl py-7 sm:py-10">
      <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-violet">
            Votre activité
          </p>
          <h1 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">Notifications</h1>
          <p className="mt-2 text-sm text-ink-doux">{unreadCount} notification(s) non lue(s)</p>
        </div>
        <Button variant="outline" onClick={() => void markAllRead()} disabled={unreadCount === 0}>
          Tout marquer comme lu
        </Button>
      </div>
      {error ? (
        <p
          role="alert"
          className="mb-5 rounded-carte bg-erreur-doux px-4 py-3 text-sm font-semibold text-erreur"
        >
          {error}
        </p>
      ) : null}
      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="rounded-carte border border-lavande bg-white p-7 text-center text-sm text-ink-doux">
            Vous n’avez aucune notification pour le moment.
          </div>
        ) : (
          items.map((item) => (
            <article
              key={item.id}
              className={
                item.readAt
                  ? 'rounded-carte border border-lavande bg-white p-5'
                  : 'rounded-carte border border-violet/20 bg-violet/5 p-5'
              }
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-extrabold text-ink">{item.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-ink-doux">{item.body}</p>
                  <time className="mt-3 block text-xs text-texte-doux">
                    {new Date(item.createdAt).toLocaleString('fr-FR')}
                  </time>
                </div>
                {!item.readAt ? (
                  <Button variant="outline" onClick={() => void markRead(item.id)}>
                    Lu
                  </Button>
                ) : null}
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
