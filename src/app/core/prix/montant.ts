import { LOCALE_ID, Pipe, PipeTransform, inject } from '@angular/core';
import { Devise, Montant } from '../api/reservation';
import { formaterDollars, formaterFrancs } from './prix';

/** Affiche un montant figé d'une réservation, en dollars ou en francs. */
@Pipe({ name: 'montant' })
export class MontantPipe implements PipeTransform {
  private readonly locale = inject(LOCALE_ID);

  transform(montant: Montant, devise: Devise = 'USD'): string {
    return devise === 'CDF' && montant.cdf !== null
      ? formaterFrancs(montant.cdf, this.locale)
      : formaterDollars(montant.cents, this.locale);
  }
}
