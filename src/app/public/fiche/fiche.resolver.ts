import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { etatErreur } from '../../core/api/etat-erreur';
import { LogementDetail } from '../../core/api/logement';
import { ReponseHttp } from '../../core/api/reponse-http';
import { Resultat } from '../../core/api/resultat';
import { LogementsApi } from '../../core/logements/logements-api';

export const resoudreFiche: ResolveFn<Resultat<LogementDetail>> = (route) => {
  const reponse = inject(ReponseHttp);
  const router = inject(Router);
  return inject(LogementsApi)
    .trouver(route.paramMap.get('slug') ?? '')
    .pipe(
      map((valeur): Resultat<LogementDetail> => ({ etat: 'ok', valeur })),
      catchError((erreur: unknown) => {
        const nouveau = nouvelleAdresse(erreur);
        if (nouveau) {
          reponse.statut(301);
          return of(new RedirectCommand(router.createUrlTree([`/${route.url[0].path}`, nouveau])));
        }
        return of(reponse.echec(etatErreur(erreur)));
      }),
    );
};

/** L'API répond « deplace » avec le nouveau slug quand l'adresse d'un logement a changé. */
function nouvelleAdresse(erreur: unknown): string | undefined {
  const corps = erreur instanceof HttpErrorResponse ? erreur.error?.erreur : undefined;
  return corps?.code === 'deplace' ? corps.slug : undefined;
}
