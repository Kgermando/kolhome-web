import { DatePipe } from '@angular/common';
import { Component, computed, input, linkedSignal, model } from '@angular/core';
import {
  Jour,
  Periode,
  aujourdhui,
  joursDuMois,
  moisSuivant,
  nuitPrise,
  sejourLibre,
} from '../../core/dates/dates';

const MOIS_MAX = 12;

/** Choix d'une arrivée puis d'un départ. Le jour du départ d'un autre client reste une arrivée possible. */
@Component({
  selector: 'app-calendrier',
  imports: [DatePipe],
  templateUrl: './calendrier.html',
  styleUrl: './calendrier.scss',
})
export class Calendrier {
  readonly occupees = input.required<readonly Periode[]>();
  readonly arrivee = model<Jour | null>(null);
  readonly depart = model<Jour | null>(null);

  private readonly aujourdhui = aujourdhui();
  private readonly premierMois = this.aujourdhui.slice(0, 7);
  private readonly dernierMois = `${+this.premierMois.slice(0, 4) + MOIS_MAX / 12}${this.premierMois.slice(4)}`;

  protected readonly mois = linkedSignal(() => this.arrivee()?.slice(0, 7) ?? this.premierMois);
  protected readonly debutPossible = computed(() => this.mois() > this.premierMois);
  protected readonly finPossible = computed(() => this.mois() < this.dernierMois);
  /** Du lundi au dimanche. Écrits ici car Angular n'a pas de forme courte en swahili. */
  protected readonly libelleOccupe = $localize`:@@calendrier.occupe:Occupé`;
  protected readonly semaine = $localize`:@@calendrier.semaine:lu ma me je ve sa di`.split(' ');

  protected readonly grille = computed(() => {
    const { vides, jours } = joursDuMois(this.mois());
    const arrivee = this.arrivee();
    const depart = this.depart();
    return {
      vides: Array.from({ length: vides }, (_, i) => i),
      jours: jours.map((jour) => ({
        jour,
        numero: +jour.slice(8),
        possible: this.possible(jour),
        occupe: jour >= this.aujourdhui && !this.possible(jour),
        borne: jour === arrivee || jour === depart,
        dedans: !!arrivee && !!depart && arrivee < jour && jour < depart,
      })),
    };
  });

  protected changerMois(sens: 1 | -1): void {
    this.mois.set(moisSuivant(this.mois(), sens));
  }

  protected choisir(jour: Jour): void {
    const mois = this.mois();
    if (this.departPossible(jour)) {
      this.depart.set(jour);
    } else {
      this.arrivee.set(jour);
      this.depart.set(null);
    }
    this.mois.set(mois);
  }

  private possible(jour: Jour): boolean {
    if (jour < this.aujourdhui) {
      return false;
    }
    return this.departPossible(jour) || !nuitPrise(jour, this.occupees());
  }

  private departPossible(jour: Jour): boolean {
    const arrivee = this.arrivee();
    return !!arrivee && !this.depart() && sejourLibre(arrivee, jour, this.occupees());
  }
}
