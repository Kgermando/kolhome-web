import { Component, inject, input, signal } from '@angular/core';
import { FormField, FormRoot, form } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { Quartier } from '../../core/api/quartier';
import { TRANCHES_PRIX } from '../../core/logements/tranches-prix';
import { Bouton } from '../bouton/bouton';

/** Recherche de l'accueil : un quartier et un budget mènent à la liste filtrée. */
@Component({
  selector: 'app-recherche-logement',
  imports: [FormField, FormRoot, Bouton],
  templateUrl: './recherche-logement.html',
  styleUrl: './recherche-logement.scss',
})
export class RechercheLogement {
  private readonly router = inject(Router);
  readonly quartiers = input.required<Quartier[]>();
  protected readonly tranches = TRANCHES_PRIX;
  private readonly modele = signal({ quartier: '', prix: '' });

  protected readonly f = form(this.modele, () => {}, {
    submission: {
      action: async () => {
        const { quartier, prix } = this.modele();
        const chemin = quartier ? ['/kolwezi', quartier] : ['/logements'];
        await this.router.navigate(chemin, { queryParams: prix ? { prix } : {} });
      },
    },
  });
}
