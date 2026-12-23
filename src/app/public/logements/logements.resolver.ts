import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { ListeLogements } from '../../core/api/logement';
import { ReponseHttp } from '../../core/api/reponse-http';
import { Resultat } from '../../core/api/resultat';
import { LogementsApi } from '../../core/logements/logements-api';
import { etatErreur } from '../../core/api/etat-erreur';

export const resoudreLogements: ResolveFn<Resultat<ListeLogements>> = (route) => {
  const reponse = inject(ReponseHttp);
  const { queryParamMap } = route;
  return inject(LogementsApi)
    .lister({ prix: queryParamMap.get('prix'), page: queryParamMap.get('page') })
    .pipe(
      map((valeur): Resultat<ListeLogements> =>
        valeur.page > valeur.pages ? reponse.echec('introuvable') : { etat: 'ok', valeur },
      ),
      catchError((erreur: unknown) => of(reponse.echec(etatErreur(erreur)))),
    );
};
