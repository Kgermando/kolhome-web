import { Component, computed, input } from '@angular/core';
import { Parametres } from '../../core/api/reservation';

@Component({
  selector: 'app-conditions-annulation',
  templateUrl: './conditions-annulation.html',
  styleUrl: './conditions-annulation.scss',
})
export class ConditionsAnnulation {
  readonly reglages = input.required<Parametres['reglages']>();
  protected readonly jours = computed(() =>
    Math.round(this.reglages().remboursementTotalHeures / 24),
  );
}
