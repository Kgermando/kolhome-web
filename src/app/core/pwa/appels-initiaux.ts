import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MemoireHorsConnexion } from './memoire-hors-connexion';

export const noterAppelsInitiaux: HttpInterceptorFn = (requete, suivant) => {
  if (requete.method === 'GET') {
    inject(MemoireHorsConnexion).noter(requete.urlWithParams);
  }
  return suivant(requete);
};
