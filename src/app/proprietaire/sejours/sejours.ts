import { httpResource } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { messageApi } from '../../core/gestion/action';
import { DollarsPipe } from '../../core/gestion/dollars';
import { ReservationProprietaire } from '../../core/gestion/gestion';
import { Seo } from '../../core/seo/seo';

/** Séjours payés dans les logements du propriétaire. Le contact du client reste chez KolHome. */
@Component({
  selector: 'app-sejours',
  imports: [DatePipe, DollarsPipe],
  templateUrl: './sejours.html',
  styleUrl: './sejours.scss',
})
export class Sejours {
  protected readonly liste = httpResource<ReservationProprietaire[]>(
    () => '/api/v1/proprietaire/reservations',
  );
  protected readonly messageApi = messageApi;

  protected etatVersement(s: ReservationProprietaire): string {
    return s.reversee
      ? $localize`:@@proprietaire.sejours.versee:(versée)`
      : $localize`:@@proprietaire.sejours.a-recevoir:(à recevoir)`;
  }

  constructor() {
    inject(Seo).prive($localize`:@@proprietaire.sejours.sejours:Séjours`);
  }
}
