import { useCallback, useEffect, useState } from 'react';

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

export function useInstallPrompt() {
  const [evenement, setEvenement] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const surInvite = (e: Event) => {
      e.preventDefault();
      setEvenement(e as BeforeInstallPromptEvent);
    };
    const surInstallation = () => setEvenement(null);
    window.addEventListener('beforeinstallprompt', surInvite);
    window.addEventListener('appinstalled', surInstallation);
    return () => {
      window.removeEventListener('beforeinstallprompt', surInvite);
      window.removeEventListener('appinstalled', surInstallation);
    };
  }, []);

  const installer = useCallback(async () => {
    if (!evenement) return;
    await evenement.prompt();
    await evenement.userChoice;
    setEvenement(null);
  }, [evenement]);

  return { peutInstaller: evenement !== null, installer };
}
