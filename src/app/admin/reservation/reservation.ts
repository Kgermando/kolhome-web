import { HttpClient, httpResource } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MontantPipe } from '../../core/prix/montant';
import { Action, messageApi } from '../../core/gestion/action';
import { DollarsPipe } from '../../core/gestion/dollars';
import { ReservationEquipeDetail } from '../../core/gestion/gestion';
import {
  ETATS_PAIEMENT,
  ETATS_REMBOURSEMENT,
  FORMAT_DATE_HEURE,
  OPERATEURS,
} from '../../core/gestion/libelles';
import { STATUTS, TYPES_PAIEMENT } from '../../core/reservations/statuts';
import { Seo } from '../../core/seo/seo';
import { Confirmer } from '../../espace/confirmer/confirmer';

@Component({
  selector: 'app-reservation-admin',
  imports: [DatePipe, RouterLink, MontantPipe, DollarsPipe, Confirmer],
  templateUrl: './reservation.html',
  styleUrl: './reservation.scss',
})
export class ReservationAdmin {
  readonly id = input.required<string>();
  private readonly http = inject(HttpClient);
  protected readonly detail = httpResource<ReservationEquipeDetail>(
    () => `/api/v1/admin/reservations/${this.id()}`,
  );
  protected readonly statuts = STATUTS;
  protected readonly types = TYPES_PAIEMENT;
  protected readonly operateurs = OPERATEURS;
  protected readonly messageApi = messageApi;
  protected readonly action = new Action();
  protected readonly etatsPaiement = ETATS_PAIEMENT;
  protected readonly etatsRemboursement = ETATS_REMBOURSEMENT;
  protected readonly formatDate = FORMAT_DATE_HEURE;
  protected readonly whatsapp = computed(() =>
    this.detail.hasValue() ? `https://wa.me/${this.detail.value().client.telephone.slice(1)}` : '',
  );

  constructor() {
    inject(Seo).prive($localize`:@@admin.reservation.reservation:Réservation`);
  }

  protected async annuler(): Promise<void> {
    await this.action.lancer(
      () => this.http.post(`/api/v1/admin/reservations/${this.id()}/annulation`, null),
      $localize`:@@admin.reservation.reservation-annulee-remboursement-dans:Réservation annulée. Le remboursement est dans Argent.`,
    );
    this.detail.reload();
  }
}
