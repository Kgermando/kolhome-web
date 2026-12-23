import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { injecterAdmin } from '../../core/compte/admin';
import { Seo } from '../../core/seo/seo';

/** Menu « Plus » : les pages que la barre du téléphone n'a pas la place de montrer. */
@Component({
  selector: 'app-plus',
  imports: [RouterLink],
  templateUrl: './plus.html',
  styleUrl: './plus.scss',
})
export class Plus {
  protected readonly admin = injecterAdmin();

  constructor() {
    inject(Seo).prive($localize`:@@admin.plus.plus:Plus`);
  }
}
