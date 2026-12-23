import { HttpClient } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';
import { Devise } from '../api/reservation';
import { Jour } from '../dates/dates';

export interface Taux {
  jour: Jour;
  /** Francs pour 1 dollar, en dix-millièmes. */
  cdfParUsdE4: number;
}

const CLE = 'monnaie';
const UNE_HEURE = 3_600_000;

/** Monnaie d'affichage choisie par le client. Le serveur écrit toujours les pages en dollars. */
@Service()
export class Monnaie {
  private readonly http = inject(HttpClient);
  private readonly choix = signal<Devise>('USD');
  private readonly tauxRecu = signal<Taux | null>(null);
  private demarre = false;
  private demandeLe = 0;

  readonly taux = this.tauxRecu.asReadonly();
  /** Reste en dollars tant que le taux n'est pas connu. */
  readonly devise = computed<Devise>(() => (this.taux() ? this.choix() : 'USD'));

  /** À appeler après l'affichage, dans le navigateur seulement. */
  demarrer(): void {
    if (this.demarre) {
      this.actualiser();
      return;
    }
    this.demarre = true;
    if (localStorage.getItem(CLE) === 'CDF') {
      this.choix.set('CDF');
    }
    // Application laissée ouverte : le taux du jour est relu quand le client y revient.
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        this.actualiser();
      }
    });
    this.actualiser();
  }

  private actualiser(): void {
    if (Date.now() - this.demandeLe < UNE_HEURE) {
      return;
    }
    this.demandeLe = Date.now();
    this.http.get<{ taux: Taux | null }>('/api/v1/taux').subscribe({
      next: ({ taux }) => this.tauxRecu.set(taux),
      error: () => (this.demandeLe = 0),
    });
  }

  basculer(): void {
    const devise = this.devise() === 'USD' ? 'CDF' : 'USD';
    this.choix.set(devise);
    localStorage.setItem(CLE, devise);
  }
}
