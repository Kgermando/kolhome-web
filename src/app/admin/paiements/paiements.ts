import { HttpClient, httpResource } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MontantPipe } from '../../core/prix/montant';
import { Action, messageApi } from '../../core/gestion/action';
import { PaiementAVerifier } from '../../core/gestion/gestion';
import { FORMAT_DATE_HEURE, OPERATEURS } from '../../core/gestion/libelles';
import { TYPES_PAIEMENT } from '../../core/reservations/statuts';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';
import { Confirmer } from '../../espace/confirmer/confirmer';

/** Références données par les clients, à comparer avec le compte marchand. */
@Component({
  selector: 'app-paiements',
  imports: [DatePipe, RouterLink, MontantPipe, Bouton, Confirmer],
  templateUrl: './paiements.html',
  styleUrl: './paiements.scss',
})
export class Paiements {
  private readonly http = inject(HttpClient);
  protected readonly liste = httpResource<PaiementAVerifier[]>(() => '/api/v1/admin/paiements');
  protected readonly operateurs = OPERATEURS;
  protected readonly types = TYPES_PAIEMENT;
  protected readonly messageApi = messageApi;
  protected readonly action = new Action();
  /** Paiement dont on écrit le motif de rejet. */
  protected readonly aRejeter = signal('');
  protected readonly motif = signal('');
  protected readonly formatDate = FORMAT_DATE_HEURE;

  protected question(p: PaiementAVerifier): string {
    return $localize`:@@admin.paiements.question:Confirmer ${p.reference}:reference: ? Le client verra sa réservation confirmée.`;
  }

  constructor() {
    inject(Seo).prive($localize`:@@admin.paiements.paiements-verifier:Paiements à vérifier`);
  }

  protected async confirmer(p: PaiementAVerifier): Promise<void> {
    await this.action.lancer(
      () => this.http.post(`/api/v1/admin/paiements/${p.id}/confirmation`, null),
      $localize`:@@admin.paiements.confirme:Paiement ${p.reference}:reference: confirmé.`,
    );
    this.liste.reload();
  }

  protected lireMotif(evenement: Event): void {
    this.motif.set((evenement.target as HTMLTextAreaElement).value);
  }

  protected async rejeter(p: PaiementAVerifier): Promise<void> {
    await this.action.lancer(
      () => this.http.post(`/api/v1/admin/paiements/${p.id}/rejet`, { motif: this.motif() }),
      $localize`:@@admin.paiements.rejete:Paiement ${p.reference}:reference: rejeté.`,
    );
    if (this.action.erreur() === '') {
      this.aRejeter.set('');
      this.motif.set('');
      this.liste.reload();
    }
  }
}
