import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TRANCHES_PRIX } from '../../core/logements/tranches-prix';

/** Des liens plutôt que des boutons : le filtre marche sans JavaScript et se partage. */
@Component({
  selector: 'app-filtre-prix',
  imports: [RouterLink],
  templateUrl: './filtre-prix.html',
  styleUrl: './filtre-prix.scss',
})
export class FiltrePrix {
  readonly actif = input.required<string | null>();
  protected readonly tranches = TRANCHES_PRIX;
}
