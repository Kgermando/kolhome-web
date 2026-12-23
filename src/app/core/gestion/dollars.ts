import { LOCALE_ID, Pipe, PipeTransform, inject } from '@angular/core';
import { formaterDollars } from '../prix/prix';

/** Montant en centimes de dollar, comme partout dans l'API. */
@Pipe({ name: 'dollars' })
export class DollarsPipe implements PipeTransform {
  private readonly locale = inject(LOCALE_ID);

  transform(cents: number): string {
    return formaterDollars(cents, this.locale);
  }
}
