import { HttpInterceptorFn } from '@angular/common/http';
import { Injector, inject } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { codeErreur } from '../api/messages-erreur';
import { Compte } from './compte';

/** Session expirée ou fermée ailleurs : retour à la connexion, puis à la page en cours. */
export const sessionPerdue: HttpInterceptorFn = (requete, suite) => {
  const injecteur = inject(Injector);
  return suite(requete).pipe(
    tap({
      error: (e: unknown) => {
        if (codeErreur(e) === 'non_connecte') {
          const router = injecteur.get(Router);
          injecteur.get(Compte).oublier();
          router.navigate(['/connexion'], { queryParams: { retour: router.url } });
        }
      },
    }),
  );
};
