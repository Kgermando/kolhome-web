import { Component, input } from '@angular/core';

/** Libellé, champ et message d'erreur. Le champ projeté porte id="{pour}" et aria-describedby="{pour}-note". */
@Component({
  selector: 'app-champ',
  templateUrl: './champ.html',
  styleUrl: './champ.scss',
})
export class Champ {
  readonly pour = input.required<string>();
  readonly libelle = input.required<string>();
  readonly aide = input<string>();
  readonly erreur = input<string>();
}
