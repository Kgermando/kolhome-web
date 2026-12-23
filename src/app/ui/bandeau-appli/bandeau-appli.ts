import { Component, inject } from '@angular/core';
import { Connexion } from '../../core/pwa/connexion';
import { MiseAJour } from '../../core/pwa/mise-a-jour';

/** Messages de l'application : hors connexion et nouvelle version. */
@Component({
  selector: 'app-bandeau-appli',
  templateUrl: './bandeau-appli.html',
  styleUrl: './bandeau-appli.scss',
})
export class BandeauAppli {
  protected readonly connexion = inject(Connexion);
  protected readonly miseAJour = inject(MiseAJour);
}
