import { HttpClient, httpResource } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { Action } from '../../core/gestion/action';
import { DateBloquee } from '../../core/gestion/gestion';
import { ajouterJours, aujourdhui } from '../../core/dates/dates';
import { Bouton } from '../../ui/bouton/bouton';
import { Champ } from '../../ui/champ/champ';
import { Confirmer } from '../confirmer/confirmer';

/** Le propriétaire retire des nuits de la vente : il occupe le logement, ou des travaux sont prévus. */
@Component({
  selector: 'app-dates-bloquees',
  imports: [DatePipe, Bouton, Champ, Confirmer],
  templateUrl: './dates-bloquees.html',
  styleUrl: './dates-bloquees.scss',
})
export class DatesBloquees {
  readonly logement = input.required<string>();

  private readonly http = inject(HttpClient);
  private readonly adresse = computed(
    () => `/api/v1/proprietaire/logements/${this.logement()}/dates`,
  );
  protected readonly dates = httpResource<DateBloquee[]>(() => this.adresse(), {
    defaultValue: [],
  });
  protected readonly aujourdhui = aujourdhui();
  protected readonly premier = signal('');
  protected readonly dernier = signal('');
  protected readonly action = new Action();
  protected readonly dernierJour = (d: DateBloquee) => ajouterJours(d.fin, -1);

  protected lire(champ: 'premier' | 'dernier', evenement: Event): void {
    this[champ].set((evenement.target as HTMLInputElement).value);
  }

  /** Le dernier jour bloqué est inclus : l'API attend le lendemain, jour où le logement redevient libre. */
  protected async bloquer(): Promise<void> {
    const debut = this.premier();
    const dernier = this.dernier() || debut;
    if (!debut) {
      this.action.erreur.set(
        $localize`:@@espace.dates-bloquees.choisissez-premier-jour:Choisissez le premier jour.`,
      );
      return;
    }
    const corps = { debut, fin: ajouterJours(dernier, 1) };
    const liste = await this.action.lancer(
      () => this.http.post<DateBloquee[]>(this.adresse(), corps),
      $localize`:@@espace.dates-bloquees.dates-bloquees:Dates bloquées.`,
    );
    if (liste) {
      this.dates.set(liste);
      this.premier.set('');
      this.dernier.set('');
    }
  }

  protected async liberer(id: string): Promise<void> {
    const liste = await this.action.lancer(
      () => this.http.delete<DateBloquee[]>(`${this.adresse()}/${id}`),
      $localize`:@@espace.dates-bloquees.dates-liberees:Dates libérées.`,
    );
    if (liste) {
      this.dates.set(liste);
    }
  }
}
