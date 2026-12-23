/** Ce qu'une page reçoit de son résolveur : des données, ou la raison de leur absence. */
export type Resultat<T> = { etat: 'ok'; valeur: T } | { etat: EtatErreur };

export type EtatErreur = 'introuvable' | 'retire' | 'indisponible';

export const CODES_HTTP: Record<EtatErreur, number> = {
  introuvable: 404,
  retire: 410,
  indisponible: 503,
};
