import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { messageErreur } from '../../core/api/messages-erreur';
import { Compte } from '../../core/compte/compte';
import { MontantPipe } from '../../core/prix/montant';
import { ReservationsApi } from '../../core/reservations/reservations-api';
import { STATUTS } from '../../core/reservations/statuts';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';

@Component({
  selector: 'app-reservations',
  imports: [DatePipe, MontantPipe, RouterLink, Bouton],
  templateUrl: './reservations.html',
  styleUrl: './reservations.scss',
})
export class Reservations {
  protected readonly compte = inject(Compte);
  private readonly router = inject(Router);
  protected readonly liste = inject(ReservationsApi).ressourceListe();
  protected readonly statuts = STATUTS;
  protected readonly messageErreur = messageErreur;

  constructor() {
    inject(Seo).prive($localize`:@@reservations.titre:Mes réservations`);
  }

  protected async deconnecter(): Promise<void> {
    await firstValueFrom(this.compte.deconnecter());
    await this.router.navigateByUrl('/');
  }
}
