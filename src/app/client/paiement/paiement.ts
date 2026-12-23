import { Component, computed, inject, input, output, signal } from '@angular/core';
import { FormField, FormRoot, form, required } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { messageErreur } from '../../core/api/messages-erreur';
import { Devise, Parametres, ReservationDetail } from '../../core/api/reservation';
import { MontantPipe } from '../../core/prix/montant';
import { ReservationsApi } from '../../core/reservations/reservations-api';
import { Bouton } from '../../ui/bouton/bouton';
import { Champ } from '../../ui/champ/champ';
import { premiereErreur } from '../formulaires';

@Component({
  selector: 'app-paiement',
  imports: [FormField, FormRoot, MontantPipe, Bouton, Champ],
  templateUrl: './paiement.html',
  styleUrl: './paiement.scss',
})
export class Paiement {
  readonly reservation = input.required<ReservationDetail>();
  readonly du = input.required<NonNullable<ReservationDetail['aPayer']>>();
  readonly operateurs = input.required<Parametres['operateurs']>();
  /** L'argent est déjà parti : on ne demande que la référence, sans redonner le numéro. */
  readonly tardif = input(false);
  readonly declare = output<ReservationDetail>();

  private readonly api = inject(ReservationsApi);
  protected readonly erreur = signal('');
  protected readonly premiereErreur = premiereErreur;
  private readonly choix = signal({ operateur: '', devise: 'USD', reference: '' });

  protected readonly f = form(
    this.choix,
    (p) => {
      required(p.operateur, {
        message: $localize`:@@paiement.operateur.requis:Choisissez votre opérateur.`,
      });
      required(p.reference, {
        message: $localize`:@@paiement.reference.requise:Donnez la référence reçue par SMS.`,
      });
    },
    { submission: { action: () => this.envoyer() } },
  );
  protected readonly devise = computed(() => this.choix().devise as Devise);
  protected readonly operateur = computed(() =>
    this.operateurs().find((o) => o.code === this.choix().operateur),
  );

  private async envoyer(): Promise<void> {
    const { operateur, reference } = this.choix();
    this.erreur.set('');
    try {
      const { id } = this.reservation();
      const demande = { operateur, reference, devise: this.devise() };
      this.declare.emit(await firstValueFrom(this.api.declarerPaiement(id, demande)));
    } catch (e) {
      this.erreur.set(messageErreur(e));
    }
  }
}
