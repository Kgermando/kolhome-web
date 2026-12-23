import { HttpClient, httpResource } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Action, messageApi } from '../../core/gestion/action';
import { DollarsPipe } from '../../core/gestion/dollars';
import { AReverser, Reversement } from '../../core/gestion/gestion';
import { OPERATEURS } from '../../core/gestion/libelles';
import { Seo } from '../../core/seo/seo';
import { Bouton } from '../../ui/bouton/bouton';

/** Part des propriétaires : due une fois le client arrivé et le séjour payé en entier. */
@Component({
  selector: 'app-versements',
  imports: [DatePipe, DollarsPipe, Bouton],
  templateUrl: './versements.html',
  styleUrl: './versements.scss',
})
export class Versements {
  private readonly http = inject(HttpClient);
  protected readonly aFaire = httpResource<AReverser[]>(() => '/api/v1/admin/reversements/a-faire');
  protected readonly faits = httpResource<Reversement[]>(() => '/api/v1/admin/reversements');
  protected readonly operateurs = Object.entries(OPERATEURS);
  protected readonly nomOperateur = OPERATEURS;
  protected readonly messageApi = messageApi;
  protected readonly action = new Action();
  protected readonly ouvert = signal('');
  protected readonly operateur = signal('mpesa');
  protected readonly reference = signal('');

  constructor() {
    inject(Seo).prive(
      $localize`:@@admin.versements.versements-aux-proprietaires:Versements aux propriétaires`,
    );
  }

  protected lire(champ: 'operateur' | 'reference', evenement: Event): void {
    this[champ].set((evenement.target as HTMLInputElement).value);
  }

  protected async enregistrer(a: AReverser): Promise<void> {
    await this.action.lancer(
      () =>
        this.http.post('/api/v1/admin/reversements', {
          proprietaire: a.proprietaire.id,
          montantCents: a.montantCents,
          operateur: this.operateur(),
          reference: this.reference(),
        }),
      $localize`:@@admin.versements.versement-enregistre:Versement enregistré.`,
    );
    if (!this.action.erreur()) {
      this.ouvert.set('');
      this.reference.set('');
      this.aFaire.reload();
      this.faits.reload();
    }
  }
}
