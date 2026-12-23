import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { messageApi } from '../../core/gestion/action';
import { AnnoncesApi } from '../../core/gestion/annonces-api';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';
import { Pagination } from '../../ui/pagination/pagination';
import { CarteAnnonce } from '../../espace/carte-annonce/carte-annonce';

const FILTRES = [
  { valeur: 'soumis', libelle: $localize`:@@admin.logements.verifier:À vérifier` },
  { valeur: 'publie', libelle: $localize`:@@admin.logements.en-ligne:En ligne` },
  { valeur: 'brouillon', libelle: $localize`:@@admin.logements.brouillons:Brouillons` },
  { valeur: 'suspendu', libelle: $localize`:@@admin.logements.suspendues:Suspendues` },
  { valeur: 'archive', libelle: $localize`:@@admin.logements.archivees:Archivées` },
  { valeur: '', libelle: $localize`:@@admin.logements.toutes:Toutes` },
];

@Component({
  selector: 'app-logements-admin',
  imports: [RouterLink, Bouton, CarteAnnonce, Pagination],
  templateUrl: './logements.html',
  styleUrl: './logements.scss',
})
export class LogementsAdmin {
  readonly statut = input<string>();
  /** Paramètre ?page= de l'adresse : un lien partagé ouvre la même page. */
  readonly page = input<string>();
  protected readonly numero = computed(() => Math.max(1, Math.trunc(Number(this.page())) || 1));
  protected readonly filtres = FILTRES;
  protected readonly liste = inject(AnnoncesApi).ressourceListe(this.statut, this.numero);
  protected readonly messageApi = messageApi;

  constructor() {
    inject(Seo).prive($localize`:@@admin.logements.logements:Logements`);
  }
}
