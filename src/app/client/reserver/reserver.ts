import { DatePipe } from '@angular/common';
import { Component, computed, effect, inject, input, linkedSignal, signal } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { LogementDetail } from '../../core/api/logement';
import { codeErreur, messageErreur } from '../../core/api/messages-erreur';
import { Resultat } from '../../core/api/resultat';
import { Compte } from '../../core/compte/compte';
import { Jour } from '../../core/dates/dates';
import { personnes } from '../../core/logements/libelles';
import { MontantPipe } from '../../core/prix/montant';
import { ReservationsApi } from '../../core/reservations/reservations-api';
import { ARIANE_ACCUEIL, arianeQuartier } from '../../core/seo/ariane';
import { Seo } from '../../core/seo/seo';
import { EtatPage } from '../../public/etat-page/etat-page';
import { Bouton } from '../../ui/bouton/bouton';
import { Calendrier } from '../../ui/calendrier/calendrier';
import { Champ } from '../../ui/champ/champ';
import { FilAriane } from '../../ui/fil-ariane/fil-ariane';
import { ConditionsAnnulation } from '../conditions-annulation/conditions-annulation';

@Component({
  selector: 'app-reserver',
  imports: [
    DatePipe,
    MontantPipe,
    Bouton,
    Calendrier,
    Champ,
    ConditionsAnnulation,
    EtatPage,
    FilAriane,
  ],
  templateUrl: './reserver.html',
  styleUrl: './reserver.scss',
})
export class Reserver {
  readonly resultat = input.required<Resultat<LogementDetail>>();
  readonly slug = input.required<string>();
  /** Choix gardés dans l'adresse pendant la création du compte. */
  readonly arrivee = input<Jour>();
  readonly depart = input<Jour>();
  readonly nombre = input<string>();

  private readonly api = inject(ReservationsApi);
  private readonly compte = inject(Compte);
  private readonly router = inject(Router);

  protected readonly debut = linkedSignal<Jour | null>(() => this.arrivee() ?? null);
  protected readonly fin = linkedSignal<Jour | null>(() => this.depart() ?? null);
  protected readonly voyageurs = linkedSignal(() => Number(this.nombre()) || 1);
  protected readonly datesPrises = this.api.ressourceDatesPrises(this.slug);
  protected readonly devis = this.api.ressourceDevis(() => {
    const arrivee = this.debut();
    const depart = this.fin();
    return arrivee && depart ? { slug: this.slug(), arrivee, depart } : undefined;
  });
  protected readonly parametres = this.api.ressourceParametres();
  protected readonly envoi = signal(false);
  protected readonly erreur = signal('');
  protected readonly personnes = personnes;
  protected readonly messageErreur = messageErreur;

  protected readonly capacites = computed(() => {
    const r = this.resultat();
    return Array.from({ length: r.etat === 'ok' ? r.valeur.capacite : 0 }, (_, i) => i + 1);
  });
  protected readonly ariane = computed(() => {
    const r = this.resultat();
    return r.etat === 'ok'
      ? [
          ARIANE_ACCUEIL,
          arianeQuartier(r.valeur.quartier),
          { libelle: r.valeur.nom, chemin: `logement/${r.valeur.slug}` },
          { libelle: $localize`:@@reserver.titre:Réserver`, chemin: `reserver/${r.valeur.slug}` },
        ]
      : [];
  });

  constructor() {
    const seo = inject(Seo);
    effect(() => {
      const r = this.resultat();
      if (r.etat === 'ok') {
        seo.prive($localize`:@@reserver.seo:Réserver ${r.valeur.nom}:nom:`);
      }
    });
  }

  protected choisirVoyageurs(evenement: Event): void {
    this.voyageurs.set(Number((evenement.target as HTMLSelectElement).value));
  }

  protected async reserver(): Promise<void> {
    const arrivee = this.debut();
    const depart = this.fin();
    if (!arrivee || !depart || this.envoi()) {
      return;
    }
    this.envoi.set(true);
    this.erreur.set('');
    try {
      if (!(await firstValueFrom(this.compte.charger()))) {
        await this.demanderCompte(arrivee, depart);
        return;
      }
      const reservation = await firstValueFrom(
        this.api.creer({ logement: this.slug(), arrivee, depart, personnes: this.voyageurs() }),
      );
      await this.router.navigate(['/compte/reservations', reservation.id]);
    } catch (e) {
      if (codeErreur(e) === 'non_connecte') {
        await this.demanderCompte(arrivee, depart);
        return;
      }
      this.erreur.set(messageErreur(e));
      if (codeErreur(e) === 'dates_prises') {
        this.debut.set(null);
        this.fin.set(null);
        this.datesPrises.reload();
      }
    } finally {
      this.envoi.set(false);
    }
  }

  private demanderCompte(arrivee: Jour, depart: Jour): Promise<boolean> {
    const retour = this.router.createUrlTree(['/reserver', this.slug()], {
      queryParams: { arrivee, depart, nombre: this.voyageurs() },
    });
    return this.router.navigate(['/inscription'], { queryParams: { retour: retour.toString() } });
  }
}
