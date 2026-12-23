import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { messageErreur } from '../../core/api/messages-erreur';
import { LANGUE } from '../../core/langue/langue';
import { ReservationDetail } from '../../core/api/reservation';
import { personnes } from '../../core/logements/libelles';
import { MontantPipe } from '../../core/prix/montant';
import { ReservationsApi } from '../../core/reservations/reservations-api';
import { STATUTS, TYPES_PAIEMENT } from '../../core/reservations/statuts';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';
import { Echeance } from '../echeance/echeance';
import { Paiement } from '../paiement/paiement';

@Component({
  selector: 'app-reservation',
  imports: [DatePipe, MontantPipe, RouterLink, Bouton, Echeance, Paiement],
  templateUrl: './reservation.html',
  styleUrl: './reservation.scss',
})
export class PageReservation {
  readonly id = input.required<string>();

  private readonly api = inject(ReservationsApi);
  protected readonly detail = this.api.ressourceDetail(this.id);
  protected readonly parametres = this.api.ressourceParametres();
  protected readonly statuts = STATUTS;
  protected readonly typesPaiement = TYPES_PAIEMENT;
  protected readonly personnes = personnes;
  protected readonly messageErreur = messageErreur;
  protected readonly confirmation = signal(false);
  protected readonly erreur = signal('');
  private readonly langue = inject(LANGUE);
  /** Le reçu existe dès qu'un paiement est confirmé par KolHome. */
  protected readonly recu = computed(() => {
    const r = this.detail.hasValue() ? this.detail.value() : undefined;
    return r?.paiements.some((p) => p.statut === 'confirme')
      ? `/api/v1/reservations/${r.id}/recu.pdf?langue=${this.langue}`
      : null;
  });

  /** Le client a payé, mais trop tard : d'autres ont pris les dates. */
  protected readonly aRembourser = computed(() => {
    const r = this.detail.hasValue() ? this.detail.value() : undefined;
    return r?.statut === 'expiree' && r.paiements.some((p) => p.statut !== 'rejete');
  });

  /** Le solde reste à payer : réservation en cours, et pas encore de paiement du solde. */
  protected readonly soldeAttendu = computed(() => {
    const r = this.detail.hasValue() ? this.detail.value() : undefined;
    return (
      !!r &&
      r.solde.cents > 0 &&
      ['attente_acompte', 'acompte_a_verifier', 'confirmee'].includes(r.statut) &&
      !r.paiements.some((p) => p.type === 'solde' && p.statut !== 'rejete')
    );
  });

  constructor() {
    inject(Seo).prive($localize`:@@reservation.titre:Ma réservation`);
  }

  protected actualiser(r: ReservationDetail): void {
    this.detail.set(r);
    // Le nouveau statut est en haut de la page.
    scrollTo(0, 0);
  }

  protected async annuler(): Promise<void> {
    this.erreur.set('');
    try {
      this.detail.set(await firstValueFrom(this.api.annuler(this.id())));
      this.confirmation.set(false);
    } catch (e) {
      this.erreur.set(messageErreur(e));
    }
  }
}
