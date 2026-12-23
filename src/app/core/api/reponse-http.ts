import { RESPONSE_INIT, Service, inject } from '@angular/core';
import { CODES_HTTP, EtatErreur, Resultat } from './resultat';

/** Fixe le code HTTP de la page pendant le rendu serveur. Sans effet dans le navigateur. */
@Service()
export class ReponseHttp {
  private readonly reponse = inject(RESPONSE_INIT, { optional: true });

  echec(etat: EtatErreur): Resultat<never> {
    this.statut(CODES_HTTP[etat]);
    return { etat };
  }

  statut(code: number): void {
    if (this.reponse) {
      this.reponse.status = code;
    }
  }
}
