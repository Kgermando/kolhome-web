import { HttpErrorResponse } from '@angular/common/http';
import { signal } from '@angular/core';
import { Observable, firstValueFrom, isObservable } from 'rxjs';
import { MESSAGES_GESTION } from './messages-api';

const PANNE = $localize`:@@gestion.action.erreur-survenue-verifiez-connexion:Une erreur est survenue. Vérifiez la connexion, puis réessayez.`;

/** Le site français garde le texte précis de l'API ; les autres langues le traduisent par son code. */
const FRANCAIS = ($localize.locale ?? 'fr').startsWith('fr');

/** Message d'erreur de l'API dans la langue du site. */
export function messageApi(erreur: unknown): string {
  if (!(erreur instanceof HttpErrorResponse)) {
    return PANNE;
  }
  const { code, message } = erreur.error?.erreur ?? {};
  if (FRANCAIS && message) {
    return message;
  }
  return MESSAGES_GESTION[code] ?? PANNE;
}

export function codeApi(erreur: unknown): string | undefined {
  return erreur instanceof HttpErrorResponse ? erreur.error?.erreur?.code : undefined;
}

/** Suit une action : en cours, réussie ou refusée. Une instance par composant. */
export class Action {
  readonly enCours = signal(false);
  readonly erreur = signal('');
  readonly message = signal('');
  /** Code de la dernière erreur de l'API, stable quelle que soit la langue. */
  readonly code = signal<string | undefined>(undefined);

  async lancer<T>(faire: () => Observable<T> | Promise<T>, reussite = ''): Promise<T | undefined> {
    if (this.enCours()) {
      return undefined;
    }
    this.enCours.set(true);
    this.erreur.set('');
    this.message.set('');
    this.code.set(undefined);
    try {
      const resultat = faire();
      const valeur = await (isObservable(resultat)
        ? firstValueFrom(resultat, { defaultValue: undefined as T })
        : resultat);
      this.message.set(reussite);
      return valeur;
    } catch (e) {
      this.erreur.set(messageApi(e));
      this.code.set(codeApi(e));
      return undefined;
    } finally {
      this.enCours.set(false);
    }
  }
}
