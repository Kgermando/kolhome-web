import { Component } from '@angular/core';
import { injecterAdmin } from '../../core/compte/admin';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

/** Onglets de l'argent : ce que les clients ont payé, ce qu'on leur rend, ce qu'on verse aux propriétaires. */
@Component({
  selector: 'app-argent',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './argent.html',
  styleUrl: './argent.scss',
})
export class Argent {
  protected readonly admin = injecterAdmin();
}
