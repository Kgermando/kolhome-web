import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { Compte, Utilisateur } from './compte';
import { accueilDe } from './retour';

/** Ouvre un espace aux rôles donnés. Les autres comptes retournent à leur propre espace. */
export function roleRequis(...roles: Utilisateur['role'][]): CanActivateFn {
  return (_route, etat) => {
    const router = inject(Router);
    return inject(Compte)
      .charger()
      .pipe(
        map((u) => {
          if (!u) {
            return router.createUrlTree(['/connexion'], { queryParams: { retour: etat.url } });
          }
          return roles.includes(u.role) ? true : router.parseUrl(accueilDe(u.role));
        }),
        catchError(() => of(true)),
      );
  };
}

/** Le lien « Compte » de l'en-tête mène chacun à son espace. */
export const versEspace: CanActivateFn = () => {
  const router = inject(Router);
  return inject(Compte)
    .charger()
    .pipe(
      map((u) => router.parseUrl(u ? accueilDe(u.role) : '/connexion')),
      catchError(() => of(router.parseUrl('/compte/reservations'))),
    );
};
