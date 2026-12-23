import { DatePipe } from '@angular/common';
import { Component, afterNextRender, inject } from '@angular/core';
import { Monnaie } from '../../core/prix/monnaie';

@Component({
  selector: 'app-bascule-monnaie',
  imports: [DatePipe],
  templateUrl: './bascule-monnaie.html',
  styleUrl: './bascule-monnaie.scss',
})
export class BasculeMonnaie {
  protected readonly monnaie = inject(Monnaie);

  constructor() {
    afterNextRender(() => this.monnaie.demarrer());
  }
}
