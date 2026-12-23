import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { Compte } from './compte';

/** Envoie vers la connexion, puis ramène à la page demandée. */
export const connecte: CanActivateFn = (_route, etat) => {
  const router = inject(Router);
  const connexion = router.createUrlTree(['/connexion'], { queryParams: { retour: etat.url } });
  return inject(Compte)
    .charger()
    .pipe(
      map((u) => (u ? true : connexion)),
      // API injoignable : la page s'ouvre et affiche elle-même l'erreur.
      catchError(() => of(true)),
    );
};
