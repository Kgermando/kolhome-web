import { HttpErrorResponse } from '@angular/common/http';
import { EtatErreur } from './resultat';

export function etatErreur(erreur: unknown): EtatErreur {
  switch (erreur instanceof HttpErrorResponse ? erreur.status : 0) {
    case 400:
    case 404:
      return 'introuvable';
    case 410:
      return 'retire';
    default:
      return 'indisponible';
  }
}
