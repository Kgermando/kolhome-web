import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { LogementResume } from '../../core/api/logement';
import { LogementsApi } from '../../core/logements/logements-api';
import { Quartier } from '../../core/api/quartier';
import { QuartiersApi } from '../../core/api/quartiers-api';

/** L'accueil reste utile sans les quartiers : une erreur de l'API ne bloque pas la page. */
export const resoudreQuartiers: ResolveFn<Quartier[]> = () =>
  inject(QuartiersApi)
    .lister()
    .pipe(catchError(() => of([])));

/** Logements montrés sur l'accueil : la première page de la liste, sans filtre. */
export const resoudreVedettes: ResolveFn<LogementResume[]> = () =>
  inject(LogementsApi)
    .lister({})
    .pipe(
      map((liste) => liste.logements.slice(0, 6)),
      catchError(() => of([])),
    );
