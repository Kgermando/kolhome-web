import { DOCUMENT } from '@angular/common';
import { Service, inject, signal } from '@angular/core';

/** Suit la connexion du téléphone : les réseaux mobiles de Kolwezi coupent souvent. */
@Service()
export class Connexion {
  private readonly fenetre = inject(DOCUMENT).defaultView;
  private readonly etat = signal(this.fenetre?.navigator.onLine ?? true);
  readonly enLigne = this.etat.asReadonly();

  constructor() {
    this.fenetre?.addEventListener('online', () => this.etat.set(true));
    this.fenetre?.addEventListener('offline', () => this.etat.set(false));
  }
}
