import { Signal } from '@angular/core';

interface EtatChamp {
  touched: Signal<boolean>;
  errors: Signal<readonly { message?: string }[]>;
}

/** Message à montrer sous un champ, une fois que le client l'a quitté. */
export function premiereErreur(champ: EtatChamp): string | undefined {
  return champ.touched() ? champ.errors()[0]?.message : undefined;
}

/**
 * Forme d'un numéro de téléphone avant l'envoi : chiffres, espaces, points, tirets,
 * parenthèses et « + » au début. L'API vérifie ensuite le numéro exact.
 */
export const FORMAT_TELEPHONE = /^\+?[\d\s().-]{8,20}$/;
