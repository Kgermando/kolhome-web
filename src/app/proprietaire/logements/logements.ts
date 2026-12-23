import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { messageApi } from '../../core/gestion/action';
import { AnnoncesApi } from '../../core/gestion/annonces-api';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';
import { Pagination } from '../../ui/pagination/pagination';
import { CarteAnnonce } from '../../espace/carte-annonce/carte-annonce';

@Component({
  selector: 'app-logements-proprietaire',
  imports: [RouterLink, Bouton, CarteAnnonce, Pagination],
  templateUrl: './logements.html',
  styleUrl: './logements.scss',
})
export class LogementsProprietaire {
  /** Paramètre ?page= de l'adresse : un lien partagé ouvre la même page. */
  readonly page = input<string>();
  protected readonly numero = computed(() => Math.max(1, Math.trunc(Number(this.page())) || 1));
  protected readonly liste = inject(AnnoncesApi).ressourceListe(() => '', this.numero);
  protected readonly messageApi = messageApi;

  constructor() {
    inject(Seo).prive($localize`:@@proprietaire.logements.mes-logements:Mes logements`);
  }
}
