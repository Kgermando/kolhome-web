import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { catchError, forkJoin, map, of } from 'rxjs';
import { etatErreur } from '../../core/api/etat-erreur';
import { ListeLogements } from '../../core/api/logement';
import { Quartier } from '../../core/api/quartier';
import { QuartiersApi } from '../../core/api/quartiers-api';
import { ReponseHttp } from '../../core/api/reponse-http';
import { Resultat } from '../../core/api/resultat';
import { LogementsApi } from '../../core/logements/logements-api';

export interface DonneesQuartier {
  quartier: Quartier;
  liste: ListeLogements;
}

export const resoudreQuartier: ResolveFn<Resultat<DonneesQuartier>> = (route) => {
  const reponse = inject(ReponseHttp);
  const slug = route.paramMap.get('quartier') ?? '';
  const { queryParamMap } = route;
  return forkJoin({
    quartiers: inject(QuartiersApi).lister(),
    liste: inject(LogementsApi).lister({
      quartier: slug,
      prix: queryParamMap.get('prix'),
      page: queryParamMap.get('page'),
    }),
  }).pipe(
    map(({ quartiers, liste }): Resultat<DonneesQuartier> => {
      const quartier = quartiers.find((q) => q.slug === slug);
      return quartier && liste.page <= liste.pages
        ? { etat: 'ok', valeur: { quartier, liste } }
        : reponse.echec('introuvable');
    }),
    catchError((erreur: unknown) => of(reponse.echec(etatErreur(erreur)))),
  );
};
