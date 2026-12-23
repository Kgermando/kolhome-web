import { httpResource } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MontantPipe } from '../../core/prix/montant';
import { messageApi } from '../../core/gestion/action';
import { ReservationEquipe } from '../../core/gestion/gestion';
import { STATUTS } from '../../core/reservations/statuts';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';

const FILTRES = [
  { valeur: '', libelle: $localize`:@@admin.reservations.toutes:Toutes` },
  { valeur: 'acompte_a_verifier', libelle: $localize`:@@admin.reservations.verifier:À vérifier` },
  { valeur: 'confirmee', libelle: $localize`:@@admin.reservations.confirmees:Confirmées` },
  { valeur: 'retard', libelle: $localize`:@@admin.reservations.solde-en-retard:Solde en retard` },
  { valeur: 'attente_acompte', libelle: $localize`:@@admin.reservations.payer:À payer` },
  { valeur: 'annulee', libelle: $localize`:@@admin.reservations.annulees:Annulées` },
  { valeur: 'expiree', libelle: $localize`:@@admin.reservations.expirees:Expirées` },
  { valeur: 'rejetee', libelle: $localize`:@@admin.reservations.rejetees:Rejetées` },
];

@Component({
  selector: 'app-reservations-admin',
  imports: [DatePipe, RouterLink, MontantPipe, Bouton],
  templateUrl: './reservations.html',
  styleUrl: './reservations.scss',
})
export class ReservationsAdmin {
  /** Paramètres de l'adresse : un lien partagé ouvre la même liste. */
  readonly statut = input('');
  readonly recherche = input('');
  readonly page = input('1');

  /** Le routeur met undefined quand le paramètre manque dans l'adresse. */
  protected readonly pageCourante = computed(() => this.page() || '1');
  private readonly router = inject(Router);
  protected readonly filtres = FILTRES;
  protected readonly statuts = STATUTS;
  protected readonly messageApi = messageApi;
  protected readonly saisie = signal('');
  protected readonly liste = httpResource<ReservationEquipe[]>(() => ({
    url: '/api/v1/admin/reservations',
    params: {
      statut: this.statut() ?? '',
      recherche: this.recherche() ?? '',
      page: this.pageCourante(),
    },
  }));

  constructor() {
    inject(Seo).prive($localize`:@@admin.reservations.reservations:Réservations`);
  }

  protected lire(evenement: Event): void {
    this.saisie.set((evenement.target as HTMLInputElement).value);
  }

  protected chercher(evenement: Event): void {
    evenement.preventDefault();
    this.router.navigate([], {
      queryParams: { recherche: this.saisie() || null, page: null },
      queryParamsHandling: 'merge',
    });
  }

  protected pageSuivante(sens: 1 | -1): number {
    return Math.max(1, Number(this.pageCourante()) + sens);
  }
}
