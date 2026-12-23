import { Component, input } from '@angular/core';

/** L'or est réservé à « Réserver » : un seul bouton « principal » par écran. */
@Component({
  selector: 'a[appBouton], button[appBouton]',
  templateUrl: './bouton.html',
  styleUrl: './bouton.scss',
  host: { '[class]': 'variante()' },
})
export class Bouton {
  readonly variante = input<'principal' | 'secondaire' | 'contour'>('secondaire');
}
