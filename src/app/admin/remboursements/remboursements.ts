import { HttpClient, httpResource } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Component, inject, LOCALE_ID } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Action, messageApi } from '../../core/gestion/action';
import { DollarsPipe } from '../../core/gestion/dollars';
import { RemboursementAFaire } from '../../core/gestion/gestion';
import { MOTIFS_REMBOURSEMENT } from '../../core/gestion/libelles';
import { formaterDollars } from '../../core/prix/prix';
import { Seo } from '../../core/seo/seo';
import { Confirmer } from '../../espace/confirmer/confirmer';

@Component({
  selector: 'app-remboursements',
  imports: [DatePipe, RouterLink, DollarsPipe, Confirmer],
  templateUrl: './remboursements.html',
  styleUrl: './remboursements.scss',
})
export class Remboursements {
  private readonly http = inject(HttpClient);
  protected readonly liste = httpResource<RemboursementAFaire[]>(
    () => '/api/v1/admin/remboursements',
  );
  protected readonly motifs = MOTIFS_REMBOURSEMENT;
  protected readonly messageApi = messageApi;
  protected readonly action = new Action();
  private readonly locale = inject(LOCALE_ID);

  constructor() {
    inject(Seo).prive($localize`:@@admin.remboursements.remboursements:Remboursements`);
  }

  protected question(b: RemboursementAFaire): string {
    const montant = formaterDollars(b.montantCents, this.locale);
    return $localize`:@@admin.remboursements.question:Avez-vous envoyé ${montant}:montant: à ${b.client.nom}:nom: ?`;
  }

  protected async fait(b: RemboursementAFaire): Promise<void> {
    await this.action.lancer(
      () => this.http.post(`/api/v1/admin/remboursements/${b.id}/fait`, null),
      $localize`:@@admin.remboursements.remboursement-note:Remboursement noté.`,
    );
    this.liste.reload();
  }
}
