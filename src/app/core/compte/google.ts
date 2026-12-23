/** Bibliothèque « Se connecter avec Google », chargée seulement sur les pages de connexion. */
interface IdentiteGoogle {
  initialize(options: {
    client_id: string;
    callback: (reponse: { credential: string }) => void;
    ux_mode?: 'popup';
    use_fedcm_for_button?: boolean;
  }): void;
  renderButton(element: HTMLElement, options: Record<string, string | number>): void;
}

declare global {
  interface Window {
    google?: { accounts: { id: IdentiteGoogle } };
  }
}

const ADRESSE = 'https://accounts.google.com/gsi/client';
let chargement: Promise<IdentiteGoogle> | undefined;

export function chargerGoogle(document: Document): Promise<IdentiteGoogle> {
  chargement ??= new Promise((reussite, echec) => {
    const script = document.createElement('script');
    script.src = ADRESSE;
    script.async = true;
    script.onload = () =>
      window.google ? reussite(window.google.accounts.id) : echec(new Error('google'));
    script.onerror = () => {
      chargement = undefined;
      echec(new Error('google'));
    };
    document.head.appendChild(script);
  });
  return chargement;
}
