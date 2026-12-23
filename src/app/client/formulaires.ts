import { Signal } from '@angular/core';

interface EtatChamp {
  touched: Signal<boolean>;
  errors: Signal<readonly { message?: string }[]>;
}

/** Message à montrer sous un champ, une fois que le client l'a quitté. */
export function premiereErreur(champ: EtatChamp): string | undefined {
  return champ.touched() ? champ.errors()[0]?.message : undefined;
}
