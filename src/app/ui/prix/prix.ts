import { Component, LOCALE_ID, computed, inject, input } from '@angular/core';
import { Monnaie } from '../../core/prix/monnaie';
import { convertir, formaterDollars, formaterFrancs, parNuit } from '../../core/prix/prix';

/** Prix d'une nuit, dans la monnaie choisie par le client. */
@Component({
  selector: 'app-prix',
  templateUrl: './prix.html',
  styleUrl: './prix.scss',
})
export class Prix {
  readonly cents = input.required<number>();
  private readonly monnaie = inject(Monnaie);
  private readonly locale = inject(LOCALE_ID);

  protected readonly texte = computed(() => {
    const taux = this.monnaie.taux();
    return parNuit(
      taux && this.monnaie.devise() === 'CDF'
        ? formaterFrancs(convertir(this.cents(), taux.cdfParUsdE4), this.locale)
        : formaterDollars(this.cents(), this.locale),
    );
  });
}
