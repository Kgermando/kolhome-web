import { httpResource } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Compte } from '../../core/compte/compte';
import { messageApi } from '../../core/gestion/action';
import { DollarsPipe } from '../../core/gestion/dollars';
import { ReservationProprietaire, TableauProprietaire } from '../../core/gestion/gestion';
import { aujourdhui } from '../../core/dates/dates';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';

@Component({
  selector: 'app-tableau-proprietaire',
  imports: [DatePipe, RouterLink, DollarsPipe, Bouton],
  templateUrl: './tableau.html',
  styleUrl: './tableau.scss',
})
export class TableauProprietairePage {
  protected readonly compte = inject(Compte);
  protected readonly tableau = httpResource<TableauProprietaire>(
    () => '/api/v1/proprietaire/tableau',
  );
  private readonly sejours = httpResource<ReservationProprietaire[]>(
    () => '/api/v1/proprietaire/reservations',
  );
  protected readonly messageApi = messageApi;
  /** Les cinq prochains séjours confirmés. */
  protected readonly prochains = computed(() => {
    const jour = aujourdhui();
    return this.sejours.hasValue()
      ? this.sejours
          .value()
          .filter((s) => s.statut === 'confirmee' && s.depart > jour)
          .sort((a, b) => a.arrivee.localeCompare(b.arrivee))
          .slice(0, 5)
      : [];
  });

  constructor() {
    inject(Seo).prive($localize`:@@proprietaire.tableau.espace-proprietaire:Espace propriétaire`);
  }
}
